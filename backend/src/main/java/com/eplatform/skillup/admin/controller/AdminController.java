package com.eplatform.skillup.admin.controller;
import com.eplatform.skillup.admin.dto.DemoClassDto;
import com.eplatform.skillup.admin.dto.InstructorDetailsDto;
import com.eplatform.skillup.admin.dto.StudentDetailsDto;
import com.eplatform.skillup.admin.dto.VisitorDetailsDto;
import com.eplatform.skillup.admin.service.AdminService;
import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.dto.LoginRequest;
import com.eplatform.skillup.auth.dto.LoginResponse;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.service.AuthenticationService;
import com.eplatform.skillup.dto.ApiResponse;
import com.eplatform.skillup.instructor.dto.InstructorDto;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/admin")
public class AdminController {
    private final AdminService adminService;
    private final AuthenticationService authenticationService;
    public AdminController(AdminService adminService, AuthenticationService authenticationService) {
        this.adminService = adminService;
        this.authenticationService = authenticationService;
    }
    @GetMapping("/authorize")
    public ResponseEntity<?> authorizeAdmin(Authentication authentication) {
        return authenticationService.getCurrentUser(authentication);
    }
    @GetMapping("/visitor")
    public ResponseEntity<List<VisitorDetailsDto>> visitor() {
        return ResponseEntity.ok(adminService.getAllVisitor());
    }

    @GetMapping("/student")
    public ResponseEntity<List<StudentDetailsDto>> student() {
        return ResponseEntity.ok(adminService.getAllUsers(Role.STUDENT));
    }
    @GetMapping("/instructor")
    public ResponseEntity<List<InstructorDetailsDto>> instructor() {
        return ResponseEntity.ok(adminService.getAllInstructors());
    }
    @GetMapping("/{courseId}")
    public ResponseEntity<List<InstructorDetailsDto>> getInstructor(@PathVariable("courseId") UUID courseId) {
        return ResponseEntity.ok(adminService.getAllCoursesByInstructorId(courseId));
    }
    @PostMapping("/sendDemoClass")
    public ResponseEntity<String> setDemoClass(@RequestBody DemoClassDto demoClassDto) {
        return ResponseEntity.ok(adminService.sendDemoClass(demoClassDto));
    }
    @GetMapping("/onBoardInstructor")
    public ResponseEntity<ApiResponse> OnBoardInstructor(
            @RequestParam
            @Email(message = "Invalid email")
            @NotBlank(message = "Email is required")
            String email
    ) {

        adminService.OnBoardInstructor(email);

        return ResponseEntity.ok(
                new ApiResponse(
                        true,
                        "Instructor invitation sent successfully"
                )
        );
    }
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {

        AuthResponseDto.AuthenticationResult result =
                authenticationService.adminLogin(request);
        return  authenticationService.authenticationResponse(
                result,
                HttpStatus.OK,
                false
        );
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(@AuthenticationPrincipal User user) {
        // Admin login does not issue a refresh cookie, so invalidate the authenticated user directly.
        authenticationService.logoutCurrentUser(user);

        ResponseCookie deleteAccessCookie = ResponseCookie.from("access_token", "")
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ZERO)
                .build();

        ResponseCookie deleteRefreshCookie = ResponseCookie.from("refresh_token", "")
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ZERO)
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, deleteAccessCookie.toString())
                .header(HttpHeaders.SET_COOKIE, deleteRefreshCookie.toString())
                .body(Map.of("message", "logged out successfully"));
    }
}
