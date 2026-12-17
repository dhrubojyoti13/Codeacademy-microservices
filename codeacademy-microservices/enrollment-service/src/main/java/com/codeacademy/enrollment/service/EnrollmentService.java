package com.codeacademy.enrollment.service;

import com.codeacademy.enrollment.dto.CourseSnapshotDto;
import com.codeacademy.enrollment.dto.EnrollmentRequest;
import com.codeacademy.enrollment.dto.EnrollmentResponse;
import com.codeacademy.enrollment.entity.Enrollment;
import com.codeacademy.enrollment.entity.EnrollmentStatus;
import com.codeacademy.enrollment.repository.EnrollmentRepository;
import com.codeacademy.enrollment.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final RestClient.Builder restClientBuilder;
    private final JwtService jwtService;

    @Value("${services.course-url}")
    private String courseServiceUrl;

    @Transactional
    public EnrollmentResponse createEnrollment(String studentEmail, String jwtToken, EnrollmentRequest request) {
        String slug = request.getCourseSlug().trim().toLowerCase();

        boolean alreadyEnrolled = enrollmentRepository.existsByStudentEmailAndCourseSlugAndStatusNotIn(
                studentEmail,
                slug,
                List.of(EnrollmentStatus.CANCELLED, EnrollmentStatus.PAYMENT_REJECTED)
        );
        if (alreadyEnrolled) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You already have an active or pending enrollment for this course");
        }

        CourseSnapshotDto course = fetchCourseFromCatalog(slug);
        if (course == null || !course.isActive()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found or inactive");
        }

        String fullName = extractStudentName(jwtToken, studentEmail);

        Enrollment enrollment = Enrollment.builder()
                .bookingReference(generateBookingReference())
                .studentEmail(studentEmail)
                .studentName(fullName)
                .courseId(course.getId())
                .courseSlug(course.getSlug())
                .courseTitle(course.getTitle())
                .amount(course.getPrice())
                .status(EnrollmentStatus.PENDING_PAYMENT)
                .build();

        return mapToResponse(enrollmentRepository.save(enrollment));
    }

    public List<EnrollmentResponse> getStudentEnrollments(String studentEmail) {
        return enrollmentRepository.findByStudentEmailOrderByEnrolledAtDesc(studentEmail)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public EnrollmentResponse getEnrollmentById(UUID id) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));
        return mapToResponse(enrollment);
    }

    @Transactional
    public EnrollmentResponse updateEnrollmentStatus(UUID id, EnrollmentStatus status) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));
        enrollment.setStatus(status);
        return mapToResponse(enrollmentRepository.save(enrollment));
    }

    private CourseSnapshotDto fetchCourseFromCatalog(String slug) {
        try {
            return restClientBuilder.baseUrl(courseServiceUrl).build()
                    .get()
                    .uri("/api/courses/{slug}", slug)
                    .retrieve()
                    .body(CourseSnapshotDto.class);
        } catch (RestClientResponseException ex) {
            if (ex.getStatusCode() == HttpStatus.NOT_FOUND) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found");
            }
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Course service unavailable");
        }
    }

    private String extractStudentName(String jwtToken, String fallbackEmail) {
        try {
            String name = jwtService.extractClaim(jwtToken, claims -> claims.get("fullName", String.class));
            return (name != null && !name.isBlank()) ? name : fallbackEmail;
        } catch (Exception ex) {
            return fallbackEmail;
        }
    }

    private String generateBookingReference() {
        String datePart = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
        String randomPart = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        return "ENR-" + datePart + "-" + randomPart;
    }

    private EnrollmentResponse mapToResponse(Enrollment e) {
        return EnrollmentResponse.builder()
                .id(e.getId())
                .bookingReference(e.getBookingReference())
                .studentName(e.getStudentName())
                .studentEmail(e.getStudentEmail())
                .courseId(e.getCourseId())
                .courseSlug(e.getCourseSlug())
                .courseTitle(e.getCourseTitle())
                .amount(e.getAmount())
                .status(e.getStatus())
                .enrolledAt(e.getEnrolledAt())
                .build();
    }
}
