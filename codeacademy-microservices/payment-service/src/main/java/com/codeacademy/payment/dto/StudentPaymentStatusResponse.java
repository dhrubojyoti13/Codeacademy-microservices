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
public class StudentPaymentStatusResponse {
    private UUID paymentId;
    private String bookingReference;
    private String courseTitle;
    private BigDecimal amount;
    private String transactionReference;
    private PaymentStatus paymentStatus;
    private LocalDateTime submittedAt;
    private LocalDateTime verifiedAt;
    private String adminRemarks;
}
