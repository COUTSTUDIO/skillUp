package com.eplatform.skillup.payment.service;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.course.repository.CourseRepository;
import com.eplatform.skillup.course.enums.CourseFormat;
import com.eplatform.skillup.enrollment.repository.EnrollmentRepository;
import com.eplatform.skillup.enrollment.service.EnrollmentService;
import com.eplatform.skillup.payment.dto.CreateOrderRequest;
import com.eplatform.skillup.payment.dto.PaymentOrderResponse;
import com.eplatform.skillup.payment.dto.VerifyPaymentRequest;
import com.eplatform.skillup.payment.entity.Payment;
import com.eplatform.skillup.payment.repository.PaymentRepository;
import com.eplatform.skillup.student.entity.Student;
import com.eplatform.skillup.student.repository.StudentRepository;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.UUID;

@Service
public class PaymentService {
    private final CourseRepository courseRepository;
    private final StudentRepository studentRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final PaymentRepository paymentRepository;
    private final EnrollmentService enrollmentService;

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    public PaymentService(CourseRepository courseRepository, StudentRepository studentRepository, EnrollmentRepository enrollmentRepository, PaymentRepository paymentRepository, EnrollmentService enrollmentService) {
        this.courseRepository = courseRepository;
        this.studentRepository = studentRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.paymentRepository = paymentRepository;
        this.enrollmentService = enrollmentService;
    }

    public PaymentOrderResponse createOrder(User user, CreateOrderRequest request) throws Exception {
        Student student = studentRepository.findByUserId(user.getId());
        if (student == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student profile not found");
        }
        UUID courseId = request.getCourseId();

        if (enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), courseId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Already enrolled in this course");
        }

        Course course = courseRepository.findById(request.getCourseId()).orElse(null);
        if (course == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Course not found"
            );
        }
        try {
            CourseFormat supported = CourseFormat.from(course.getFormat());
            CourseFormat selected = CourseFormat.from(request.getFormat());
            if (selected == CourseFormat.BOTH || !supported.supports(selected)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selected format is not available for this course");
            }
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selected format is not available for this course");
        }
        // Get course price from database and convert rupees to paise
        String sanitizedPrice = course.getPrice() == null
                ? ""
                : course.getPrice().replaceAll("[^0-9.]", "");
        if (sanitizedPrice.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid course price");
        }
        long amount;
        try {
            amount = new BigDecimal(sanitizedPrice)
                    .multiply(BigDecimal.valueOf(100))
                    .longValueExact();
        } catch (NumberFormatException | ArithmeticException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid course price");
        }

        RazorpayClient client = new RazorpayClient(keyId, keySecret);

        JSONObject orderData = new JSONObject();
        orderData.put("amount", amount);
        orderData.put("currency", "INR");
        orderData.put("receipt", "receipt_" + UUID.randomUUID());

        Order order = client.orders.create(orderData);

        Payment payment = new Payment();
        payment.setUserId(user.getId());
        payment.setCourseId(courseId);
        payment.setEnrollmentPhone(request.getPhoneNumber());
        payment.setEnrollmentFormat(request.getFormat());
        payment.setAmount(amount);
        payment.setCurrency("INR");
        payment.setRazorpayOrderId(order.get("id"));
        payment.setStatus("PENDING");

        paymentRepository.save(payment);

        return new PaymentOrderResponse(
                keyId,
                order.get("id"),
                amount,
                "INR",
                course.getTitle());
    }

    public String verifyPayment(User user, VerifyPaymentRequest request) throws Exception {
        Payment payment = paymentRepository.findByRazorpayOrderIdAndUserId(request.getRazorpayOrderId(), user.getId());
        if (payment == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment order not found");
        }

        if ("PAID".equals(payment.getStatus())) {
            return "Payment already verified";
        }

        if (!"PENDING".equals(payment.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid payment status");
        }

        JSONObject data = new JSONObject();
        data.put("razorpay_order_id", payment.getRazorpayOrderId());
        data.put("razorpay_payment_id", request.getRazorpayPaymentId());
        data.put("razorpay_signature", request.getRazorpaySignature());

        boolean valid = Utils.verifyPaymentSignature(data, keySecret);

        if (!valid) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid payment signature");
        }

        payment.setRazorpayPaymentId(request.getRazorpayPaymentId());
        payment.setStatus("PAID");

        paymentRepository.save(payment);

        enrollmentService.enroll(user, payment.getCourseId(), payment.getEnrollmentPhone(), payment.getEnrollmentFormat());

        return "Payment verified and enrollment is done";
    }
}
