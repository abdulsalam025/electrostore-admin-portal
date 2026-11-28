package com.electrostore.backend.service;

import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.entity.SalesOrder;
import com.electrostore.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;
    private final SalesOrderRepository salesOrderRepository;

    public Map<String, Object> getSummary() {
        List<SalesOrder> allOrders = salesOrderRepository.findAll();

        BigDecimal totalSales = allOrders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .map(SalesOrder::getGrandTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Long> statusCounts = new LinkedHashMap<>();
        for (OrderStatus s : OrderStatus.values()) {
            statusCounts.put(s.name(), salesOrderRepository.countByOrderStatus(s));
        }

        Map<String, BigDecimal> monthlySales = new TreeMap<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM");
        allOrders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .forEach(o -> {
                    String month = o.getOrderDate().format(fmt);
                    monthlySales.merge(month, o.getGrandTotal(), BigDecimal::add);
                });

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalProducts", productRepository.count());
        summary.put("totalCustomers", customerRepository.count());
        summary.put("totalOrders", (long) allOrders.size());
        summary.put("totalSales", totalSales);
        summary.put("statusCounts", statusCounts);
        summary.put("monthlySales", monthlySales);
        return summary;
    }
}
