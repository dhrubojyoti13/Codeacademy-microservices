package com.codeacademy.enrollment.repository;

import com.codeacademy.enrollment.entity.Enrollment;
import com.codeacademy.enrollment.entity.EnrollmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface EnrollmentRepository extends JpaRepository<Enrollment, UUID> {
    List<Enrollment> findByStudentEmailOrderByEnrolledAtDesc(String studentEmail);
    Optional<Enrollment> findByBookingReference(String bookingReference);
    boolean existsByStudentEmailAndCourseSlugAndStatusNotIn(
            String studentEmail,
            String courseSlug,
            List<EnrollmentStatus> excludedStatuses
    );
}
