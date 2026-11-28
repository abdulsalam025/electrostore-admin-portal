package com.electrostore.backend.service;

import com.electrostore.backend.dto.OrderItemDto;
import com.electrostore.backend.entity.OrderItem;
import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.entity.Product;
import com.electrostore.backend.entity.SalesOrder;
import com.electrostore.backend.exception.BusinessConflictException;
import com.electrostore.backend.exception.ResourceNotFoundException;
import com.electrostore.backend.repository.OrderItemRepository;
import com.electrostore.backend.repository.SalesOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderItemService {

    private final OrderItemRepository orderItemRepository;
    private final SalesOrderService salesOrderService;
    private final SalesOrderRepository salesOrderRepository;

    public List<OrderItemDto> getAll(Long orderId) {
        List<OrderItem> items = (orderId != null)
                ? orderItemRepository.findBySalesOrderOrderId(orderId)
                : orderItemRepository.findAll();
        return items.stream().map(salesOrderService::toItemDto).toList();
    }

    public OrderItemDto getById(Long id) {
        return salesOrderService.toItemDto(findEntity(id));
    }

    @Transactional
    public OrderItemDto create(OrderItemDto dto) {
        if (dto.getOrderId() == null) {
            throw new IllegalArgumentException("orderId is required");
        }
        SalesOrder order = salesOrderService.findEntity(dto.getOrderId());
        salesOrderService.addItemInternal(order, dto.getProductId(), dto.getQuantity());
        salesOrderService.recalculateTotals(order);
        salesOrderRepository.save(order);

        OrderItem saved = order.getItems().stream()
                .filter(i -> i.getProduct().getProductId().equals(dto.getProductId()))
                .findFirst()
                .orElseThrow();
        return salesOrderService.toItemDto(saved);
    }

    @Transactional
    public OrderItemDto update(Long id, OrderItemDto dto) {
        OrderItem item = findEntity(id);
        SalesOrder order = item.getSalesOrder();
        if (order.getOrderStatus() != OrderStatus.PENDING) {
            throw new BusinessConflictException("Items can only be updated on PENDING orders");
        }
        Product product = item.getProduct();
        if (product.getStockQuantity() < dto.getQuantity()) {
            throw new BusinessConflictException("Insufficient stock for " + product.getSku() +
                    ": requested " + dto.getQuantity() + ", available " + product.getStockQuantity());
        }
        item.setQuantity(dto.getQuantity());
        item.setLineTotal(item.getUnitPrice().multiply(BigDecimal.valueOf(dto.getQuantity())).setScale(2, RoundingMode.HALF_UP));
        orderItemRepository.save(item);

        salesOrderService.recalculateTotals(order);
        salesOrderRepository.save(order);
        return salesOrderService.toItemDto(item);
    }

    @Transactional
    public void delete(Long id) {
        OrderItem item = findEntity(id);
        SalesOrder order = item.getSalesOrder();
        if (order.getOrderStatus() != OrderStatus.PENDING) {
            throw new BusinessConflictException("Items can only be deleted from PENDING orders");
        }
        order.getItems().remove(item);
        orderItemRepository.delete(item);
        salesOrderService.recalculateTotals(order);
        salesOrderRepository.save(order);
    }

    private OrderItem findEntity(Long id) {
        return orderItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("OrderItem not found with id: " + id));
    }
}
