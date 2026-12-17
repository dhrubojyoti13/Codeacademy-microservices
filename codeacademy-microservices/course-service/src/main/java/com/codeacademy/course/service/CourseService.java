package com.codeacademy.course.service;

import com.codeacademy.course.dto.CourseRequest;
import com.codeacademy.course.dto.CourseResponse;
import com.codeacademy.course.entity.Course;
import com.codeacademy.course.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    public Page<CourseResponse> getAllActiveCourses(String search, Pageable pageable) {
        Page<Course> courses = (search != null && !search.isBlank())
                ? courseRepository.findByActiveTrueAndTitleContainingIgnoreCase(search.trim(), pageable)
                : courseRepository.findByActiveTrue(pageable);
        return courses.map(this::mapToResponse);
    }

    public CourseResponse getActiveCourseBySlug(String slug) {
        Course course = courseRepository.findBySlugAndActiveTrue(slug)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
        return mapToResponse(course);
    }

    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        String normalizedSlug = request.getSlug().trim().toLowerCase();
        if (courseRepository.existsBySlug(normalizedSlug)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course slug already exists");
        }

        Course course = Course.builder()
                .title(request.getTitle().trim())
                .slug(normalizedSlug)
                .shortDescription(request.getShortDescription())
                .description(request.getDescription())
                .price(request.getPrice())
                .durationWeeks(request.getDurationWeeks())
                .level(request.getLevel())
                .language(request.getLanguage())
                .thumbnailUrl(request.getThumbnailUrl())
                .active(true)
                .build();

        return mapToResponse(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse updateCourse(UUID id, CourseRequest request) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        String normalizedSlug = request.getSlug().trim().toLowerCase();
        if (!existing.getSlug().equals(normalizedSlug) && courseRepository.existsBySlug(normalizedSlug)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course slug already exists");
        }

        existing.setTitle(request.getTitle().trim());
        existing.setSlug(normalizedSlug);
        existing.setShortDescription(request.getShortDescription());
        existing.setDescription(request.getDescription());
        existing.setPrice(request.getPrice());
        existing.setDurationWeeks(request.getDurationWeeks());
        existing.setLevel(request.getLevel());
        existing.setLanguage(request.getLanguage());
        existing.setThumbnailUrl(request.getThumbnailUrl());

        return mapToResponse(courseRepository.save(existing));
    }

    @Transactional
    public void deactivateCourse(UUID id) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
        existing.setActive(false);
        courseRepository.save(existing);
    }

    @Transactional
    public CourseResponse updateCourseStatus(UUID id, boolean active) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
        existing.setActive(active);
        return mapToResponse(courseRepository.save(existing));
    }

    private CourseResponse mapToResponse(Course c) {
        return CourseResponse.builder()
                .id(c.getId())
                .title(c.getTitle())
                .slug(c.getSlug())
                .shortDescription(c.getShortDescription())
                .description(c.getDescription())
                .price(c.getPrice())
                .durationWeeks(c.getDurationWeeks())
                .level(c.getLevel())
                .language(c.getLanguage())
                .thumbnailUrl(c.getThumbnailUrl())
                .active(c.isActive())
                .createdAt(c.getCreatedAt())
                .build();
    }
}
