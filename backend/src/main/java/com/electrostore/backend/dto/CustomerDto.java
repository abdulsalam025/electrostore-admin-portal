package com.electrostore.backend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CustomerDto {
    private Long customerId;

    @NotBlank(message = "Customer code is required")
    @Pattern(regexp = "^CUST-\\d{4,6}$", message = "Customer code must match CUST-0001")
    private String customerCode;

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 120, message = "Full name must be 2-120 characters")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Size(max = 150, message = "Email cannot exceed 150 characters")
    private String email;

    @NotBlank(message = "Phone is required")
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Phone must be a valid 10-digit Indian mobile number")
    private String phone;

    @NotBlank(message = "Billing address is required")
    @Size(min = 5, max = 300, message = "Billing address must be 5-300 characters")
    private String billingAddress;

    @NotBlank(message = "Shipping address is required")
    @Size(min = 5, max = 300, message = "Shipping address must be 5-300 characters")
    private String shippingAddress;

    private Boolean active = true;
    private Long totalOrders;
    private BigDecimal totalSpending;
}
