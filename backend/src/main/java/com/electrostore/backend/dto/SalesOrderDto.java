package com.electrostore.backend.dto;

import com.electrostore.backend.entity.OrderStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
public class SalesOrderDto {
    private Long orderId;
    private String orderNumber;

    @NotNull(message = "Customer is required")
    private Long customerId;

    private String customerName;
    private String customerCode;

    @PastOrPresent(message = "Order date cannot be in the future")
    private LocalDateTime orderDate;

    private OrderStatus orderStatus;
    private BigDecimal subtotal;
    private BigDecimal taxAmount;
    private BigDecimal grandTotal;

    private LocalDateTime confirmedAt;
    private LocalDateTime shippedAt;
    private LocalDateTime deliveredAt;
    private LocalDateTime cancelledAt;

    @Valid
    private List<OrderItemDto> items = new ArrayList<>();
}
