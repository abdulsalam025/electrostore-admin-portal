package com.electrostore.backend.controller;

import com.electrostore.backend.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final DashboardService dashboardService;

    @GetMapping("/sales")
    public Map<String, Object> getSalesReport() {
        return dashboardService.getSummary();
    }

    @GetMapping("/sales-by-category")
    public List<Map<String, Object>> getSalesByCategory() {
        return dashboardService.getSalesByCategory();
    }

    @GetMapping("/low-stock")
    public List<Map<String, Object>> getLowStockProducts() {
        return dashboardService.getLowStockProducts();
    }

    @GetMapping("/top-products")
    public List<Map<String, Object>> getTopProducts() {
        return dashboardService.getTopProducts();
    }
}