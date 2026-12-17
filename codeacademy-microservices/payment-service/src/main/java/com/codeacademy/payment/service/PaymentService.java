package com.codeacademy.payment.service;

import com.codeacademy.payment.dto.*;
import com.codeacademy.payment.entity.Payment;
import com.codeacademy.payment.entity.PaymentStatus;
import com.codeacademy.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final RestClient.Builder restClientBuilder;

    @Value("${services.enrollment-url}")
    private String enrollmentServiceUrl;

    @Transactional
    public PaymentResponse submitPayment(String studentEmail, String jwtToken, PaymentSubmitRequest request) {
        String txnRef = request.getTransactionReference().trim();
        if (paymentRepository.existsByTransactionReference(txnRef)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This transaction reference has already been submitted");
        }

        EnrollmentSnapshotDto enrollment = fetchEnrollment(request.getEnrollmentId(), jwtToken);
        if (!enrollment.getStudentEmail().equalsIgnoreCase(studentEmail)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only submit payment for your own enrollment");
        }

        if ("ACTIVE".equalsIgnoreCase(enrollment.getStatus()) || "CANCELLED".equalsIgnoreCase(enrollment.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Payment cannot be submitted for enrollment in status: " + enrollment.getStatus()
            );
        }

        if (paymentRepository.existsByEnrollmentIdAndStatus(enrollment.getId(), PaymentStatus.PENDING)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A pending payment verification already exists for this enrollment");
        }

        Payment payment = Payment.builder()
                .enrollmentId(enrollment.getId())
                .bookingReference(enrollment.getBookingReference())
                .studentEmail(enrollment.getStudentEmail())
                .studentName(enrollment.getStudentName())
                .courseTitle(enrollment.getCourseTitle())
                .transactionReference(txnRef)
                .amount(enrollment.getAmount())
                .status(PaymentStatus.PENDING)
                .build();

        Payment saved = paymentRepository.save(payment);
        syncEnrollmentStatus(enrollment.getId(), "PAYMENT_SUBMITTED", jwtToken);

        return PaymentResponse.builder()
                .id(saved.getId())
                .enrollmentId(saved.getEnrollmentId())
                .bookingReference(saved.getBookingReference())
                .transactionReference(saved.getTransactionReference())
                .amount(saved.getAmount())
                .status(saved.getStatus())
                .submittedAt(saved.getSubmittedAt())
                .build();
    }

    public List<StudentPaymentStatusResponse> getMyPayments(String studentEmail) {
        return paymentRepository.findByStudentEmailOrderBySubmittedAtDesc(studentEmail)
                .stream()
                .map(p -> StudentPaymentStatusResponse.builder()
                        .paymentId(p.getId())
                        .bookingReference(p.getBookingReference())
                        .courseTitle(p.getCourseTitle())
                        .amount(p.getAmount())
                        .transactionReference(p.getTransactionReference())
                        .paymentStatus(p.getStatus())
                        .submittedAt(p.getSubmittedAt())
                        .verifiedAt(p.getVerifiedAt())
                        .adminRemarks(p.getAdminRemarks())
                        .build())
                .toList();
    }

    public List<AdminPaymentResponse> getAllPayments() {
        return paymentRepository.findAllByOrderBySubmittedAtDesc()
                .stream()
                .map(this::mapToAdminResponse)
                .toList();
    }

    public List<AdminPaymentResponse> getPendingPayments() {
        return paymentRepository.findByStatusOrderBySubmittedAtAsc(PaymentStatus.PENDING)
                .stream()
                .map(this::mapToAdminResponse)
                .toList();
    }

    @Transactional
    public AdminPaymentResponse approvePayment(UUID paymentId, String remarks, String jwtToken) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment record not found"));

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Only pending payments can be approved");
        }

        payment.setStatus(PaymentStatus.APPROVED);
        payment.setVerifiedAt(LocalDateTime.now());
        payment.setAdminRemarks(remarks);

        Payment saved = paymentRepository.save(payment);
        syncEnrollmentStatus(payment.getEnrollmentId(), "ACTIVE", jwtToken);
        return mapToAdminResponse(saved);
    }

    @Transactional
    public AdminPaymentResponse rejectPayment(UUID paymentId, String remarks, String jwtToken) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment record not found"));

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Only pending payments can be rejected");
        }

        payment.setStatus(PaymentStatus.REJECTED);
        payment.setVerifiedAt(LocalDateTime.now());
        payment.setAdminRemarks(remarks);

        Payment saved = paymentRepository.save(payment);
        syncEnrollmentStatus(payment.getEnrollmentId(), "PAYMENT_REJECTED", jwtToken);
        return mapToAdminResponse(saved);
    }

    private EnrollmentSnapshotDto fetchEnrollment(UUID enrollmentId, String jwtToken) {
        try {
            return restClientBuilder.baseUrl(enrollmentServiceUrl).build()
                    .get()
                    .uri("/api/internal/enrollments/{id}", enrollmentId)
                    .header("Authorization", "Bearer " + jwtToken)
                    .retrieve()
                    .body(EnrollmentSnapshotDto.class);
        } catch (RestClientResponseException ex) {
            if (ex.getStatusCode() == HttpStatus.NOT_FOUND) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found");
            }
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Enrollment service unavailable");
        }
    }

    private void syncEnrollmentStatus(UUID enrollmentId, String status, String jwtToken) {
        try {
            restClientBuilder.baseUrl(enrollmentServiceUrl).build()
                    .put()
                    .uri(uriBuilder -> uriBuilder
                            .path("/api/internal/enrollments/{id}/status")
                            .queryParam("status", status)
                            .build(enrollmentId))
                    .header("Authorization", "Bearer " + jwtToken)
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Failed to synchronize enrollment status: " + ex.getMessage());
        }
    }

    private AdminPaymentResponse mapToAdminResponse(Payment p) {
        return AdminPaymentResponse.builder()
                .paymentId(p.getId())
                .enrollmentId(p.getEnrollmentId())
                .bookingReference(p.getBookingReference())
                .studentName(p.getStudentName())
                .studentEmail(p.getStudentEmail())
                .courseTitle(p.getCourseTitle())
                .amount(p.getAmount())
                .transactionReference(p.getTransactionReference())
                .status(p.getStatus())
                .submittedAt(p.getSubmittedAt())
                .verifiedAt(p.getVerifiedAt())
                .adminRemarks(p.getAdminRemarks())
                .build();
    }
}
