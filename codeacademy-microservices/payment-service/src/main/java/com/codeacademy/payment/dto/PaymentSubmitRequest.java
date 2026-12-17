package com.codeacademy.payment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.UUID;

@Data
public class PaymentSubmitRequest {

    @NotNull(message = "Enrollment ID is required")
    private UUID enrollmentId;

    @NotBlank(message = "Transaction reference is required")
    @Size(max = 100)
    private String transactionReference;
}
