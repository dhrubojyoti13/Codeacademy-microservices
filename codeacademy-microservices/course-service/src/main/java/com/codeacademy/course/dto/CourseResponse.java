package com.codeacademy.course.dto;

import com.codeacademy.course.entity.CourseLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@Builder
public class CourseResponse {
    private UUID id;
    private String title;
    private String slug;
    private String shortDescription;
    private String description;
    private BigDecimal price;
    private Integer durationWeeks;
    private CourseLevel level;
    private String language;
    private String thumbnailUrl;
    private boolean active;
    private LocalDateTime createdAt;
}
