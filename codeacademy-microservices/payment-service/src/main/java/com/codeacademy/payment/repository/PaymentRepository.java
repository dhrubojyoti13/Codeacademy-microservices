package com.codeacademy.payment.repository;

import com.codeacademy.payment.entity.Payment;
import com.codeacademy.payment.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {
    boolean existsByTransactionReference(String transactionReference);
    boolean existsByEnrollmentIdAndStatus(UUID enrollmentId, PaymentStatus status);
    List<Payment> findByStudentEmailOrderBySubmittedAtDesc(String studentEmail);
    List<Payment> findByStatusOrderBySubmittedAtAsc(PaymentStatus status);
    List<Payment> findAllByOrderBySubmittedAtDesc();
}
