package com.eplatform.skillup.student.controller;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.enrollment.dto.EnrollmentResponse;
import com.eplatform.skillup.enrollment.dto.EnrollmentRequest;
import com.eplatform.skillup.enrollment.service.EnrollmentService;
import com.eplatform.skillup.student.dto.StudentDashboardResponse;
import com.eplatform.skillup.student.dto.StudentProfileResponse;
import com.eplatform.skillup.student.dto.StudentUpdateRequest;
import com.eplatform.skillup.student.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentService studentService;
    private final EnrollmentService enrollmentService;

    public StudentController(StudentService studentService,
                             EnrollmentService enrollmentService) {
        this.studentService = studentService;
        this.enrollmentService = enrollmentService;
    }

    @GetMapping("/profile")
    public StudentProfileResponse getProfile(
            @AuthenticationPrincipal User user) {

        return studentService.getProfile(user);
    }

    @PutMapping("/profile")
    public StudentProfileResponse updateProfile(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody StudentUpdateRequest request) {

        return studentService.updateProfile(user, request);
    }

    @GetMapping("/dashboard")
    public StudentDashboardResponse getDashboard(
            @AuthenticationPrincipal User user) {

        return studentService.getDashboard(user);
    }


    @PostMapping("/courses/{courseId}")
    @ResponseStatus(HttpStatus.CREATED)
    public EnrollmentResponse enrollCourse(
            @AuthenticationPrincipal User user,
            @PathVariable UUID courseId,
            @Valid @RequestBody EnrollmentRequest request) {

        return enrollmentService.enroll(user, courseId, request.getPhoneNumber(), request.getFormat());
    }

    @GetMapping("/courses")
    public List<EnrollmentResponse> getMyCourses(
            @AuthenticationPrincipal User user) {
        return studentService.getEnrollments(user);
    }

    @GetMapping("/courses/{courseId}")
    public EnrollmentResponse getMyCourse(
            @AuthenticationPrincipal User user,
            @PathVariable UUID courseId) {

        return studentService.getEnrollment(user, courseId);
    }

    @DeleteMapping("/courses/{courseId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void withdrawCourse(
            @AuthenticationPrincipal User user,
            @PathVariable UUID courseId) {

        enrollmentService.withdraw(user, courseId);
    }
}
