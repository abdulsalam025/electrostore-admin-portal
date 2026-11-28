package com.electrostore.backend.controller;

import com.electrostore.backend.dto.OrderItemDto;
import com.electrostore.backend.service.OrderItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/order-items")
@RequiredArgsConstructor
public class OrderItemController {

    private final OrderItemService orderItemService;

    @GetMapping
    public List<OrderItemDto> getAll(@RequestParam(required = false) Long orderId) {
        return orderItemService.getAll(orderId);
    }

    @GetMapping("/{id}")
    public OrderItemDto getById(@PathVariable Long id) {
        return orderItemService.getById(id);
    }

    @PostMapping
    public ResponseEntity<OrderItemDto> create(@Valid @RequestBody OrderItemDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderItemService.create(dto));
    }

    @PutMapping("/{id}")
    public OrderItemDto update(@PathVariable Long id, @Valid @RequestBody OrderItemDto dto) {
        return orderItemService.update(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        orderItemService.delete(id);
    }
}
