package com.codeacademy.payment.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class EnrollmentSnapshotDto {
    private UUID id;
    private String bookingReference;
    private String studentName;
    private String studentEmail;
    private String courseTitle;
    private BigDecimal amount;
    private String status;
}
