package com.codeacademy.payment.controller;

import com.codeacademy.payment.dto.*;
import com.codeacademy.payment.service.PaymentService;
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
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/api/payments/submit")
    public ResponseEntity<PaymentResponse> submitPayment(
            Authentication authentication,
            @Valid @RequestBody PaymentSubmitRequest request
    ) {
        String token = extractToken(authentication);
        PaymentResponse response = paymentService.submitPayment(authentication.getName(), token, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/api/student/payments/my")
    public ResponseEntity<List<StudentPaymentStatusResponse>> getMyPayments(Authentication authentication) {
        return ResponseEntity.ok(paymentService.getMyPayments(authentication.getName()));
    }

    @GetMapping("/api/admin/payments")
    public ResponseEntity<List<AdminPaymentResponse>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    @GetMapping("/api/admin/payments/pending")
    public ResponseEntity<List<AdminPaymentResponse>> getPendingPayments() {
        return ResponseEntity.ok(paymentService.getPendingPayments());
    }

    @PutMapping("/api/admin/payments/{paymentId}/approve")
    public ResponseEntity<AdminPaymentResponse> approvePayment(
            Authentication authentication,
            @PathVariable UUID paymentId,
            @RequestBody(required = false) PaymentActionRequest request
    ) {
        String remarks = (request != null && request.getRemarks() != null && !request.getRemarks().isBlank())
                ? request.getRemarks().trim()
                : "Approved by administrator";
        return ResponseEntity.ok(paymentService.approvePayment(paymentId, remarks, extractToken(authentication)));
    }

    @PutMapping("/api/admin/payments/{paymentId}/reject")
    public ResponseEntity<AdminPaymentResponse> rejectPayment(
            Authentication authentication,
            @PathVariable UUID paymentId,
            @RequestBody(required = false) PaymentActionRequest request
    ) {
        String remarks = (request != null && request.getRemarks() != null && !request.getRemarks().isBlank())
                ? request.getRemarks().trim()
                : "Payment verification rejected";
        return ResponseEntity.ok(paymentService.rejectPayment(paymentId, remarks, extractToken(authentication)));
    }

    private String extractToken(Authentication authentication) {
        return authentication.getCredentials() != null ? authentication.getCredentials().toString() : "";
    }
}
