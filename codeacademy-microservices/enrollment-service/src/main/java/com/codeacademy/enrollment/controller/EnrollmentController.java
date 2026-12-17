package com.codeacademy.enrollment.controller;

import com.codeacademy.enrollment.dto.EnrollmentRequest;
import com.codeacademy.enrollment.dto.EnrollmentResponse;
import com.codeacademy.enrollment.entity.EnrollmentStatus;
import com.codeacademy.enrollment.service.EnrollmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/api/enrollments")
    public ResponseEntity<EnrollmentResponse> createEnrollment(
            Authentication authentication,
            @Valid @RequestBody EnrollmentRequest request
    ) {
        String token = authentication.getCredentials() != null ? authentication.getCredentials().toString() : "";
        EnrollmentResponse response = enrollmentService.createEnrollment(authentication.getName(), token, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/api/enrollments/my")
    public ResponseEntity<List<EnrollmentResponse>> getMyEnrollments(Authentication authentication) {
        return ResponseEntity.ok(enrollmentService.getStudentEnrollments(authentication.getName()));
    }

    @GetMapping("/api/internal/enrollments/{id}")
    public ResponseEntity<EnrollmentResponse> getEnrollmentById(@PathVariable UUID id) {
        return ResponseEntity.ok(enrollmentService.getEnrollmentById(id));
    }

    @PutMapping("/api/internal/enrollments/{id}/status")
    public ResponseEntity<EnrollmentResponse> updateStatus(
            @PathVariable UUID id,
            @RequestParam EnrollmentStatus status
    ) {
        return ResponseEntity.ok(enrollmentService.updateEnrollmentStatus(id, status));
    }
}
