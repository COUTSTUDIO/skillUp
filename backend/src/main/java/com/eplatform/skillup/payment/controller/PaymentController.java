package com.eplatform.skillup.payment.controller;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.payment.dto.CreateOrderRequest;
import com.eplatform.skillup.payment.dto.PaymentOrderResponse;
import com.eplatform.skillup.payment.dto.VerifyPaymentRequest;
import com.eplatform.skillup.payment.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/create-order")
    public PaymentOrderResponse createOrder(@AuthenticationPrincipal User user, @Valid @RequestBody CreateOrderRequest request) throws Exception {
        return paymentService.createOrder(user, request);
    }

    @PostMapping("/verify")
    public Map<String, String> verifyPayment(@AuthenticationPrincipal User user, @Valid @RequestBody VerifyPaymentRequest request) throws Exception {
        String message = paymentService.verifyPayment(user, request);
        return Map.of("message", message);
    }
}
