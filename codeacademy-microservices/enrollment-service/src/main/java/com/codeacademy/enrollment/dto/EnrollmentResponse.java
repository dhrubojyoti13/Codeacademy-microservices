package com.codeacademy.enrollment.dto;

import com.codeacademy.enrollment.entity.EnrollmentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@Builder
public class EnrollmentResponse {
    private UUID id;
    private String bookingReference;
    private String studentName;
    private String studentEmail;
    private UUID courseId;
    private String courseSlug;
    private String courseTitle;
    private BigDecimal amount;
    private EnrollmentStatus status;
    private LocalDateTime enrolledAt;
}
