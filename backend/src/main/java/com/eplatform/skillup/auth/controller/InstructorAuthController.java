package com.eplatform.skillup.auth.controller;

import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.dto.LoginRequest;
import com.eplatform.skillup.auth.dto.SignUpRequest;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.service.AuthenticationService;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.repository.InstructorRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/auth/instructor")
public class InstructorAuthController {

    private final AuthenticationService authenticationService;
    private final InstructorRepository instructorRepository;

    public InstructorAuthController(
            AuthenticationService authenticationService,
            InstructorRepository instructorRepository
    ) {
        this.authenticationService = authenticationService;
        this.instructorRepository = instructorRepository;
    }

    public record InstructorLoginResponse(
            String token,
            String role,
            UUID userId,
            UUID instructorId,
            String fullName,
            String email
    ) {}

    @PostMapping("/signUp")
    public ResponseEntity<AuthResponseDto.AuthenticationResult> register(
            @Valid @RequestBody SignUpRequest request
    ) {
        Role role = Role.INSTRUCTOR;

        AuthResponseDto.AuthenticationResult response =
                authenticationService.signUp(request, role);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<InstructorLoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {
        AuthResponseDto.AuthenticationResult result =
                authenticationService.login(request);

        User user = result.user();
        if (user.getRole() != Role.INSTRUCTOR) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "This account is not an instructor account."
            );
        }

        Instructor instructor = instructorRepository.findByUserId(user.getId());
        if (instructor == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Instructor profile not found."
            );
        }

        return ResponseEntity.ok(new InstructorLoginResponse(
                result.accessToken(),
                user.getRole().name(),
                user.getId(),
                instructor.getId(),
                user.getFullName(),
                user.getEmail()
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(Map.of("message", "logged out successfully"));
    }
}
