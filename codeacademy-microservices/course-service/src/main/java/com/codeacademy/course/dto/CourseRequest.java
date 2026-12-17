package com.codeacademy.course.dto;

import com.codeacademy.course.entity.CourseLevel;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CourseRequest {

    @NotBlank(message = "Course title is required")
    private String title;

    @NotBlank(message = "Slug is required")
    private String slug;

    @Size(max = 500)
    private String shortDescription;

    private String description;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.0")
    private BigDecimal price;

    @NotNull(message = "Duration in weeks is required")
    @Min(1)
    private Integer durationWeeks;

    @NotNull(message = "Course level is required")
    private CourseLevel level;

    private String language;
    private String thumbnailUrl;
}
