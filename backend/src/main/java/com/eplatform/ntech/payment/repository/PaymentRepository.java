package com.eplatform.ntech.payment.repository;

import com.eplatform.ntech.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {
    Payment findByRazorpayOrderIdAndUserId(String razorpayOrderId,UUID userId);
}
