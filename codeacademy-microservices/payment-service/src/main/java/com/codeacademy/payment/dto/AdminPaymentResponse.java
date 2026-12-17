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
public class AdminPaymentResponse {
    private UUID paymentId;
    private UUID enrollmentId;
    private String bookingReference;
    private String studentName;
    private String studentEmail;
    private String courseTitle;
    private BigDecimal amount;
    private String transactionReference;
    private PaymentStatus status;
    private LocalDateTime submittedAt;
    private LocalDateTime verifiedAt;
    private String adminRemarks;
}
