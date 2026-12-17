package com.codeacademy.payment.dto;

import com.codeacademy.payment.entity.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@Builder
public class PaymentResponse {
    private UUID id;
    private UUID enrollmentId;
    private String bookingReference;
    private String transactionReference;
    private BigDecimal amount;
    private PaymentStatus status;
    private LocalDateTime submittedAt;
}
