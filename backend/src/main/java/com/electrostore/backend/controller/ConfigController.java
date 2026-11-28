package com.electrostore.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    @Value("${app.tax.rate:0.18}")
    private BigDecimal taxRate;

    @Value("${app.currency:INR}")
    private String currency;

    @GetMapping
    public Map<String, Object> getConfig() {
        return Map.of(
                "taxRate", taxRate,
                "currency", currency
        );
    }
}