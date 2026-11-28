package com.electrostore.backend.dto;

import com.electrostore.backend.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class OrderStatusUpdateDto {
    @NotNull(message = "Order status is required")
    private OrderStatus status;
}
