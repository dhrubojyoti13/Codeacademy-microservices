package com.codeacademy.enrollment.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EnrollmentRequest {
    @NotBlank(message = "Course slug is required")
    private String courseSlug;
}
