package com.eplatform.skillup.auth.service;

import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.dto.LoginRequest;
import com.eplatform.skillup.auth.dto.LoginResponse;
import com.eplatform.skillup.auth.dto.SignUpRequest;
import com.eplatform.skillup.auth.entity.RefreshToken;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.repository.RefreshTokenRepository;
import com.eplatform.skillup.auth.repository.UserRepository;
import com.eplatform.skillup.security.service.JwtService;
import com.eplatform.skillup.security.service.TokenService;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Map;

@Service
public class AuthenticationService {

    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenRepository refreshTokenRepository;
    private final TokenService tokenService;

    public AuthenticationService(
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            RefreshTokenRepository refreshTokenRepository,
            TokenService tokenService
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.refreshTokenRepository = refreshTokenRepository;
        this.tokenService = tokenService;
    }


    // =========================================================
    // LOGIN
    // =========================================================

    public AuthResponseDto.AuthenticationResult login(
            LoginRequest request
    ) {
        try {
            Authentication authentication =
                    authenticationManager.authenticate(
                            new UsernamePasswordAuthenticationToken(
                                    request.getEmail(),
                                    request.getPassword()
                            )
                    );
            User user = (User) authentication.getPrincipal();

            return generateAuthenticationResult(user,15);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }

    }
    // =========================================================
    // ADMIN LOGIN
    // =========================================================
    public AuthResponseDto.AuthenticationResult adminLogin(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail().trim().toLowerCase(),
                                request.getPassword()
                        )
                );

        User user = (User) authentication.getPrincipal();

        if (user.getRole() != Role.ADMIN) {
            throw new BadCredentialsException("Invalid admin credentials");
        }

        return generateAuthenticationResult(user,60);
    }
    // =========================================================
    // SIGNUP
    // =========================================================

    public AuthResponseDto.AuthenticationResult signUp(
            SignUpRequest request,
            Role role
    ) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException(
                    "User already exists"
            );
        }

        request.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        User user = new User(request, role);

        user.setTokenValidFrom(
                Instant.now()
        );

        userRepository.save(user);

        return generateAuthenticationResult(user,15);
    }


    // =========================================================
    // GENERATE ACCESS + REFRESH TOKEN
    // =========================================================

    private AuthResponseDto.AuthenticationResult generateAuthenticationResult(
            User user, int expiresIn
    ) {

        String accessToken =
                jwtService.generateAccessToken(user,expiresIn);

        String refreshToken =
                createRefreshToken(user);

        return new AuthResponseDto.AuthenticationResult(
                accessToken,
                refreshToken,
                user
        );
    }
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            System.out.println("Authentication: NULL / NOT AUTHENTICATED");

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "authenticated", false
                    ));
        }

        System.out.println(
                "Authentication: " +
                        authentication.getClass().getName()
        );

        Object principal = authentication.getPrincipal();

        /*
         * JwtFilter puts our database User into
         * UsernamePasswordAuthenticationToken.
         */
        if (!(principal instanceof User user)) {

            System.out.println(
                    "Unexpected principal: " +
                            principal.getClass().getName()
            );

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "authenticated", false
                    ));
        }

        System.out.println(
                "Authenticated user: " +
                        user.getEmail()
        );

        return ResponseEntity.ok(
                Map.of(
                        "authenticated", true,
                        "user", Map.of(
                                "id", user.getId(),
                                "name", user.getFullName(),
                                "email", user.getEmail()
                        )
                )
        );
    }

    // =========================================================
    // CREATE REFRESH TOKEN
    // =========================================================

    private String createRefreshToken(User user) {

        return jwtService.createRefreshToken(user);
    }


    // =========================================================
    // REFRESH ACCESS TOKEN
    // =========================================================

    public AuthResponseDto.AuthenticationResult refresh(
            String rawRefreshToken
    ) {

        User user =
                validateRefreshToken(rawRefreshToken);

        String accessToken =
                jwtService.generateAccessToken(user,15);

        return new AuthResponseDto.AuthenticationResult(
                accessToken,
                null,
                user
        );
    }


    // =========================================================
    // VALIDATE REFRESH TOKEN
    // =========================================================

    private User validateRefreshToken(
            String rawToken
    ) {

        if (rawToken == null || rawToken.isBlank()) {
            throw new IllegalArgumentException(
                    "Refresh token is missing"
            );
        }

        String tokenHash =
                tokenService.hashToken(rawToken);

        RefreshToken refreshToken =
                refreshTokenRepository
                        .findByTokenHash(tokenHash)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Invalid refresh token"
                                )
                        );

        if (refreshToken.isRevoked()) {
            throw new IllegalArgumentException(
                    "Refresh token has been revoked"
            );
        }

        if (refreshToken.getExpiresAt()
                .isBefore(LocalDateTime.now())) {

            throw new IllegalArgumentException(
                    "Refresh token has expired"
            );
        }

        return refreshToken.getUser();
    }


    // =========================================================
    // FIND USER
    // =========================================================

    public User findUserByEmail(String email) {

        return userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User not found"
                        )
                );
    }


    // =========================================================
    // LOGOUT
    // =========================================================

    @Transactional
    public void logout(String rawRefreshToken) {

        if (rawRefreshToken == null ||
                rawRefreshToken.isBlank()) {
            return;
        }

        User user;

        try {

            user = validateRefreshToken(rawRefreshToken);

        } catch (IllegalArgumentException e) {

            return;
        }

        /*
         * Invalidate all access tokens issued
         * before this moment.
         */
        user.setTokenValidFrom(
                Instant.now()
        );

        userRepository.save(user);

        /*
         * Delete all refresh tokens
         * belonging to this user.
         */
        refreshTokenRepository.deleteAllByUserId(
                user.getId()
        );
    }

    /** Invalidates the authenticated user's access tokens when a refresh cookie is unavailable. */
    @Transactional
    public void logoutCurrentUser(User user) {
        if (user == null) {
            return;
        }

        user.setTokenValidFrom(Instant.now());
        userRepository.save(user);
        refreshTokenRepository.deleteAllByUserId(user.getId());
    }



    // =========================================================
    // LOGIN / SIGNUP COOKIE RESPONSE
    // =========================================================

    public ResponseEntity<LoginResponse> authenticationResponse(
            AuthResponseDto.AuthenticationResult result,
            HttpStatus status,
            boolean includeRefreshCookie
    ) {

        ResponseCookie accessCookie =
                createAccessCookie(result.accessToken());

        LoginResponse response =
                new LoginResponse(
                        null,
                        result.user()
                );

        ResponseEntity.BodyBuilder builder = ResponseEntity
                .status(status)
                .header(
                        HttpHeaders.SET_COOKIE,
                        accessCookie.toString()
                );

        if (includeRefreshCookie) {

            ResponseCookie refreshCookie =
                    createRefreshCookie(result.refreshToken());

            builder.header(
                    HttpHeaders.SET_COOKIE,
                    refreshCookie.toString()
            );
        }

        return builder.body(response);
    }


    // =========================================================
    // ACCESS TOKEN COOKIE
    // =========================================================

    public ResponseCookie createAccessCookie(
            String accessToken
    ) {

        return ResponseCookie
                .from(
                        "access_token",
                        accessToken
                )
                .httpOnly(true)
                .secure(false) // true in production
                .sameSite("Lax")
                .path("/")
                .maxAge(
                        Duration.ofMinutes(15)
                )
                .build();
    }


    // =========================================================
    // REFRESH TOKEN COOKIE
    // =========================================================

    public ResponseCookie createRefreshCookie(
            String refreshToken
    ) {

        return ResponseCookie
                .from(
                        "refresh_token",
                        refreshToken
                )
                .httpOnly(true)
                .secure(false) // true in production
                .sameSite("Lax")
                .path("/auth/student")
                .maxAge(
                        Duration.ofDays(30)
                )
                .build();
    }

}
