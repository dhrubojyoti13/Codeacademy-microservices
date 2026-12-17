package com.codeacademy.enrollment.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class CourseSnapshotDto {
    private UUID id;
    private String title;
    private String slug;
    private BigDecimal price;
    private boolean active;
}
