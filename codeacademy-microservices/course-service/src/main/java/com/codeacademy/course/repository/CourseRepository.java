package com.codeacademy.course.repository;

import com.codeacademy.course.entity.Course;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CourseRepository extends JpaRepository<Course, UUID> {
    Page<Course> findByActiveTrue(Pageable pageable);
    Page<Course> findByActiveTrueAndTitleContainingIgnoreCase(String title, Pageable pageable);
    Optional<Course> findBySlugAndActiveTrue(String slug);
    boolean existsBySlug(String slug);
}
