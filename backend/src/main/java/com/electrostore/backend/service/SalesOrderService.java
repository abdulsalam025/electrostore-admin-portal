package com.electrostore.backend.service;

import com.electrostore.backend.dto.OrderItemDto;
import com.electrostore.backend.dto.SalesOrderDto;
import com.electrostore.backend.entity.*;
import com.electrostore.backend.exception.BusinessConflictException;
import com.electrostore.backend.exception.ResourceNotFoundException;
import com.electrostore.backend.repository.OrderItemRepository;
import com.electrostore.backend.repository.ProductRepository;
import com.electrostore.backend.repository.SalesOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SalesOrderService {

    private final SalesOrderRepository salesOrderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CustomerService customerService;
    private final ProductService productService;
    private final ProductRepository productRepository;

    @Value("${app.tax.rate:0.18}")
    private BigDecimal taxRate;

    public Page<SalesOrderDto> search(OrderStatus status, LocalDateTime fromDate, LocalDateTime toDate,
                                      String search, Pageable pageable) {
        if (fromDate != null && toDate != null && fromDate.isAfter(toDate)) {
            throw new IllegalArgumentException("fromDate cannot be after toDate");
        }
        String s = (search == null || search.isBlank()) ? null : search.trim();
        return salesOrderRepository.searchOrders(status, fromDate, toDate, s, pageable).map(this::toDto);
    }

    public SalesOrderDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Transactional
    public SalesOrderDto create(SalesOrderDto dto) {
        Customer customer = customerService.findEntity(dto.getCustomerId());
        SalesOrder order = new SalesOrder();
        order.setOrderNumber(generateOrderNumber());
        order.setCustomer(customer);
        order.setOrderDate(dto.getOrderDate() != null ? dto.getOrderDate() : LocalDateTime.now());
        order.setOrderStatus(OrderStatus.PENDING);
        order = salesOrderRepository.save(order);

        if (dto.getItems() != null) {
            for (OrderItemDto itemDto : dto.getItems()) {
                addItemInternal(order, itemDto.getProductId(), itemDto.getQuantity());
            }
        }
        recalculateTotals(order);
        return toDto(salesOrderRepository.save(order));
    }

    @Transactional
    public SalesOrderDto update(Long id, SalesOrderDto dto) {
        SalesOrder order = findEntity(id);
        if (order.getOrderStatus() != OrderStatus.PENDING) {
            throw new BusinessConflictException("Only PENDING orders can be edited");
        }
        Customer customer = customerService.findEntity(dto.getCustomerId());
        order.setCustomer(customer);
        if (dto.getOrderDate() != null) order.setOrderDate(dto.getOrderDate());
        return toDto(salesOrderRepository.save(order));
    }

    @Transactional
    public SalesOrderDto updateStatus(Long id, OrderStatus targetStatus) {
        SalesOrder order = findEntity(id);
        OrderStatus current = order.getOrderStatus();

        if (current == targetStatus) {
            throw new BusinessConflictException("Order is already in status: " + current);
        }
        if (current == OrderStatus.DELIVERED || current == OrderStatus.CANCELLED) {
            throw new BusinessConflictException("Cannot change status of a " + current + " order");
        }
        if (current == OrderStatus.SHIPPED && targetStatus == OrderStatus.CANCELLED) {
            throw new BusinessConflictException("SHIPPED orders cannot be cancelled");
        }

        LocalDateTime now = LocalDateTime.now();

        if (current == OrderStatus.PENDING && targetStatus == OrderStatus.CONFIRMED) {
            if (order.getItems().isEmpty()) {
                throw new BusinessConflictException("Cannot confirm an order with zero items");
            }
            for (OrderItem item : order.getItems()) {
                Product p = item.getProduct();
                if (p.getStockQuantity() < item.getQuantity()) {
                    throw new BusinessConflictException("Insufficient stock for " + p.getSku() +
                            ": requested " + item.getQuantity() + ", available " + p.getStockQuantity());
                }
            }
            for (OrderItem item : order.getItems()) {
                Product p = item.getProduct();
                p.setStockQuantity(p.getStockQuantity() - item.getQuantity());
                productRepository.save(p);
            }
            order.setConfirmedAt(now);
        } else if (current == OrderStatus.PENDING && targetStatus == OrderStatus.CANCELLED) {
            order.setCancelledAt(now);
        } else if (current == OrderStatus.CONFIRMED && targetStatus == OrderStatus.SHIPPED) {
            order.setShippedAt(now);
        } else if (current == OrderStatus.CONFIRMED && targetStatus == OrderStatus.CANCELLED) {
            for (OrderItem item : order.getItems()) {
                Product p = item.getProduct();
                p.setStockQuantity(p.getStockQuantity() + item.getQuantity());
                productRepository.save(p);
            }
            order.setCancelledAt(now);
        } else if (current == OrderStatus.SHIPPED && targetStatus == OrderStatus.DELIVERED) {
            order.setDeliveredAt(now);
        } else {
            throw new BusinessConflictException("Invalid status transition from " + current + " to " + targetStatus);
        }

        order.setOrderStatus(targetStatus);
        return toDto(salesOrderRepository.save(order));
    }

    @Transactional
    public void delete(Long id) {
        SalesOrder order = findEntity(id);
        if (order.getOrderStatus() != OrderStatus.PENDING && order.getOrderStatus() != OrderStatus.CANCELLED) {
            throw new BusinessConflictException("Only PENDING or CANCELLED orders can be deleted");
        }
        salesOrderRepository.delete(order);
    }

    public void addItemInternal(SalesOrder order, Long productId, Integer quantity) {
        if (order.getOrderStatus() != OrderStatus.PENDING) {
            throw new BusinessConflictException("Items can only be modified on PENDING orders");
        }
        if (orderItemRepository.existsBySalesOrderOrderIdAndProductProductId(order.getOrderId(), productId)) {
            throw new BusinessConflictException("Product already exists in this order; update the existing item instead");
        }
        Product product = productService.findEntity(productId);
        if (!Boolean.TRUE.equals(product.getActive())) {
            throw new BusinessConflictException("Product is inactive: " + product.getSku());
        }
        if (product.getStockQuantity() < quantity) {
            throw new BusinessConflictException("Insufficient stock for " + product.getSku() +
                    ": requested " + quantity + ", available " + product.getStockQuantity());
        }

        OrderItem item = new OrderItem();
        item.setSalesOrder(order);
        item.setProduct(product);
        item.setQuantity(quantity);
        item.setUnitPrice(product.getUnitPrice());
        item.setLineTotal(product.getUnitPrice().multiply(BigDecimal.valueOf(quantity)).setScale(2, RoundingMode.HALF_UP));
        order.getItems().add(item);
        orderItemRepository.save(item);
    }

    public void recalculateTotals(SalesOrder order) {
        BigDecimal subtotal = order.getItems().stream()
                .map(OrderItem::getLineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal tax = subtotal.multiply(taxRate).setScale(2, RoundingMode.HALF_UP);
        BigDecimal grandTotal = subtotal.add(tax).setScale(2, RoundingMode.HALF_UP);

        order.setSubtotal(subtotal);
        order.setTaxAmount(tax);
        order.setGrandTotal(grandTotal);
    }

    public SalesOrder findEntity(Long id) {
        return salesOrderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
    }

    private String generateOrderNumber() {
        long count = salesOrderRepository.count() + 1;
        return String.format("ORD-%d-%04d", LocalDateTime.now().getYear(), count);
    }

    public SalesOrderDto toDto(SalesOrder o) {
        SalesOrderDto dto = new SalesOrderDto();
        dto.setOrderId(o.getOrderId());
        dto.setOrderNumber(o.getOrderNumber());
        dto.setCustomerId(o.getCustomer().getCustomerId());
        dto.setCustomerName(o.getCustomer().getFullName());
        dto.setCustomerCode(o.getCustomer().getCustomerCode());
        dto.setOrderDate(o.getOrderDate());
        dto.setOrderStatus(o.getOrderStatus());
        dto.setSubtotal(o.getSubtotal());
        dto.setTaxAmount(o.getTaxAmount());
        dto.setGrandTotal(o.getGrandTotal());
        dto.setConfirmedAt(o.getConfirmedAt());
        dto.setShippedAt(o.getShippedAt());
        dto.setDeliveredAt(o.getDeliveredAt());
        dto.setCancelledAt(o.getCancelledAt());
        dto.setItems(o.getItems().stream().map(this::toItemDto).toList());
        return dto;
    }

    public OrderItemDto toItemDto(OrderItem item) {
        OrderItemDto dto = new OrderItemDto();
        dto.setOrderItemId(item.getOrderItemId());
        dto.setOrderId(item.getSalesOrder().getOrderId());
        dto.setProductId(item.getProduct().getProductId());
        dto.setProductName(item.getProduct().getProductName());
        dto.setSku(item.getProduct().getSku());
        dto.setQuantity(item.getQuantity());
        dto.setUnitPrice(item.getUnitPrice());
        dto.setLineTotal(item.getLineTotal());
        return dto;
    }
}
