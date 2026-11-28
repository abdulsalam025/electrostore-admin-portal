package com.electrostore.backend.controller;

import com.electrostore.backend.dto.OrderStatusUpdateDto;
import com.electrostore.backend.dto.SalesOrderDto;
import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.service.SalesOrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class SalesOrderController {

    private final SalesOrderService salesOrderService;

    @GetMapping
    public Page<SalesOrderDto> search(
            @RequestParam(required = false) OrderStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime toDate,
            @RequestParam(required = false) String search,
            @PageableDefault(size = 10, sort = "orderDate", direction = Sort.Direction.DESC) Pageable pageable) {
        return salesOrderService.search(status, fromDate, toDate, search, pageable);
    }

    @GetMapping("/{id}")
    public SalesOrderDto getById(@PathVariable Long id) {
        return salesOrderService.getById(id);
    }

    @PostMapping
    public ResponseEntity<SalesOrderDto> create(@Valid @RequestBody SalesOrderDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(salesOrderService.create(dto));
    }

    @PutMapping("/{id}")
    public SalesOrderDto update(@PathVariable Long id, @Valid @RequestBody SalesOrderDto dto) {
        return salesOrderService.update(id, dto);
    }

    @PutMapping("/{id}/status")
    public SalesOrderDto updateStatus(@PathVariable Long id, @Valid @RequestBody OrderStatusUpdateDto dto) {
        return salesOrderService.updateStatus(id, dto.getStatus());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        salesOrderService.delete(id);
    }
}
