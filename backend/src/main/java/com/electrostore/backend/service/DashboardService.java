package com.electrostore.backend.service;

import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.entity.SalesOrder;
import com.electrostore.backend.repository.CustomerRepository;
import com.electrostore.backend.repository.OrderItemRepository;
import com.electrostore.backend.repository.ProductRepository;
import com.electrostore.backend.repository.SalesOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;
    private final SalesOrderRepository salesOrderRepository;
    private final OrderItemRepository orderItemRepository;

    public Map<String, Object> getSummary() {
        long totalProducts = productRepository.count();
        long totalCustomers = customerRepository.count();
        long totalOrders = salesOrderRepository.count();

        List<SalesOrder> allOrders = salesOrderRepository.findAll();

        // Total Sales = sum of grand_total for CONFIRMED, SHIPPED, DELIVERED
        Set<OrderStatus> countedStatuses = Set.of(
                OrderStatus.CONFIRMED, OrderStatus.SHIPPED, OrderStatus.DELIVERED
        );

        BigDecimal totalSales = allOrders.stream()
                .filter(o -> countedStatuses.contains(o.getOrderStatus()))
                .map(SalesOrder::getGrandTotal)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Long> statusCounts = new LinkedHashMap<>();
        for (OrderStatus status : OrderStatus.values()) {
            long count = allOrders.stream().filter(o -> o.getOrderStatus() == status).count();
            statusCounts.put(status.name(), count);
        }

        DateTimeFormatter monthFmt = DateTimeFormatter.ofPattern("yyyy-MM");
        Map<String, BigDecimal> monthlySales = new TreeMap<>();
        for (SalesOrder o : allOrders) {
            if (o.getOrderDate() != null && countedStatuses.contains(o.getOrderStatus())) {
                String key = o.getOrderDate().format(monthFmt);
                BigDecimal amt = o.getGrandTotal() != null ? o.getGrandTotal() : BigDecimal.ZERO;
                monthlySales.merge(key, amt, BigDecimal::add);
            }
        }

        long lowStockCount = productRepository.findAll().stream()
                .filter(p -> p.getStockQuantity() <= p.getReorderLevel())
                .count();

        // Top selling products from order_items for counted orders
        Map<Long, Map<String, Object>> productAgg = new HashMap<>();
        for (SalesOrder o : allOrders) {
            if (!countedStatuses.contains(o.getOrderStatus()) || o.getItems() == null) continue;
            o.getItems().forEach(item -> {
                Long pid = item.getProduct().getProductId();
                Map<String, Object> entry = productAgg.computeIfAbsent(pid, k -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("productId", pid);
                    m.put("productName", item.getProduct().getProductName());
                    m.put("sku", item.getProduct().getSku());
                    m.put("unitsSold", 0);
                    m.put("revenue", BigDecimal.ZERO);
                    return m;
                });
                entry.put("unitsSold", (Integer) entry.get("unitsSold") + item.getQuantity());
                BigDecimal line = item.getLineTotal() != null ? item.getLineTotal() : BigDecimal.ZERO;
                entry.put("revenue", ((BigDecimal) entry.get("revenue")).add(line));
            });
        }

        List<Map<String, Object>> topProducts = productAgg.values().stream()
                .sorted((a, b) -> ((BigDecimal) b.get("revenue")).compareTo((BigDecimal) a.get("revenue")))
                .limit(4)
                .collect(Collectors.toList());

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalProducts", totalProducts);
        summary.put("totalCustomers", totalCustomers);
        summary.put("totalOrders", totalOrders);
        summary.put("totalSales", totalSales);
        summary.put("pendingOrdersCount", statusCounts.getOrDefault("PENDING", 0L));
        summary.put("lowStockCount", lowStockCount);
        summary.put("statusCounts", statusCounts);
        summary.put("monthlySales", monthlySales);
        summary.put("topProducts", topProducts);
        return summary;
    }
}