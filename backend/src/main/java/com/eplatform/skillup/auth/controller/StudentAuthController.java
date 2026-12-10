package com.eplatform.skillup.auth.controller;

import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.dto.LoginRequest;
import com.eplatform.skillup.auth.dto.LoginResponse;
import com.eplatform.skillup.auth.dto.SignUpRequest;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.service.AuthenticationService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;

@RestController
@RequestMapping("/auth/user")
public class StudentAuthController {

    private final AuthenticationService authenticationService;

    public StudentAuthController(
            AuthenticationService authenticationService
    ) {
        this.authenticationService = authenticationService;
    }

    // =========================================================
    // CURRENT USER
    // =========================================================

    @GetMapping("/authorize")
    public ResponseEntity<?> authorize(
            Authentication authentication
    ) {
        return authenticationService.getCurrentUser(authentication);
    }


    // =========================================================
    // SIGNUP
    // =========================================================

    @PostMapping("/signup")
    public ResponseEntity<LoginResponse> register(
            @Valid @RequestBody SignUpRequest request
    ) {

        AuthResponseDto.AuthenticationResult result =
                authenticationService.signUp(
                        request,
                        Role.STUDENT
                );

        return authenticationService.authenticationResponse(
                result,
                HttpStatus.CREATED,
                true
        );
    }

    // =========================================================
    // LOGIN
    // =========================================================

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {
        try {
            AuthResponseDto.AuthenticationResult result =
                    authenticationService.login(request);
            return authenticationService.authenticationResponse(
                    result,
                    HttpStatus.OK,
                    true
            );
        }catch (Exception e) {
            System.out.println(e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }


    // =========================================================
    // GOOGLE LOGIN
    // =========================================================

    @GetMapping("/google")
    public void googleLogin(
            HttpServletResponse response
    ) throws IOException {

        response.sendRedirect(
                "/oauth2/authorization/google"
        );
    }


    // =========================================================
    // REFRESH ACCESS TOKEN
    // =========================================================

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refresh(
            @CookieValue(
                    value = "refresh_token",
                    required = false
            )
            String refreshToken
    ) {

        if (refreshToken == null ||
                refreshToken.isBlank()) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        try {

            AuthResponseDto.AuthenticationResult result =
                    authenticationService.refresh(
                            refreshToken
                    );

            /*
             * New access JWT is placed into
             * HttpOnly cookie.
             */
            ResponseCookie accessCookie =
                    authenticationService.createAccessCookie(
                            result.accessToken()
                    );

            /*
             * Do NOT return the JWT to React.
             */
            LoginResponse response =
                    new LoginResponse(
                            null,
                            result.user()
                    );

            return ResponseEntity
                    .ok()
                    .header(
                            HttpHeaders.SET_COOKIE,
                            accessCookie.toString()
                    )
                    .body(response);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }
    }


    // =========================================================
    // LOGOUT
    // =========================================================

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(
            @CookieValue(
                    value = "refresh_token",
                    required = false
            )
            String refreshToken
    ) {

        /*
         * Revoke refresh tokens and invalidate
         * previously issued access tokens.
         */
        authenticationService.logout(
                refreshToken
        );

        /*
         * Delete access_token cookie.
         */
        ResponseCookie deleteAccessCookie =
                ResponseCookie
                        .from(
                                "access_token",
                                ""
                        )
                        .httpOnly(true)
                        .secure(false) // true in production
                        .sameSite("Lax")
                        .path("/")
                        .maxAge(Duration.ZERO)
                        .build();

        /*
         * Delete refresh_token cookie.
         */
        ResponseCookie deleteRefreshCookie =
                ResponseCookie
                        .from(
                                "refresh_token",
                                ""
                        )
                        .httpOnly(true)
                        .secure(false) // true in production
                        .sameSite("Lax")
                        .path("/auth/student")
                        .maxAge(Duration.ZERO)
                        .build();

        return ResponseEntity
                .ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        deleteAccessCookie.toString()
                )
                .header(
                        HttpHeaders.SET_COOKIE,
                        deleteRefreshCookie.toString()
                )
                .body(
                        Map.of(
                                "message",
                                "logged out successfully"
                        )
                );
    }
}