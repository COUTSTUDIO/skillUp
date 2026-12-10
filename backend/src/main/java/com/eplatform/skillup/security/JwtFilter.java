package com.eplatform.skillup.security;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.repository.UserRepository;
import com.eplatform.skillup.security.service.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtFilter(
            UserRepository userRepository,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String token = getAccessToken(request);

        if (token == null || token.isBlank()) {
            filterChain.doFilter(request, response);
            return;
        }

        try {
            Claims claims = jwtService.getClaims(token);
            String email = claims.getSubject();

            if (email == null || email.isBlank()) {
                unauthorized(response, "JWT email is missing");
                return;
            }

            String normalizedEmail = email.trim().toLowerCase();

            User user = userRepository
                    .findByEmail(normalizedEmail)
                    .orElse(null);

            if (user == null) {
                unauthorized(response, "User not found");
                return;
            }

            if (claims.getIssuedAt() == null) {
                unauthorized(response, "JWT issuedAt missing");
                return;
            }

            Instant tokenIssuedAt = claims.getIssuedAt().toInstant();
            Instant tokenValidFrom = user.getTokenValidFrom();

            if (tokenValidFrom != null &&
                    tokenIssuedAt.isBefore(tokenValidFrom)) {

                SecurityContextHolder.clearContext();
                unauthorized(response, "Token has been invalidated");
                return;
            }

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            user,
                            null,
                            user.getAuthorities()
                    );

            SecurityContextHolder
                    .getContext()
                    .setAuthentication(authentication);

            filterChain.doFilter(request, response);

        } catch (JwtException | IllegalArgumentException e) {
            SecurityContextHolder.clearContext();
            unauthorized(response, "Invalid JWT");
        }
    }

    private String getAccessToken(HttpServletRequest request) {

        String authorizationHeader = request.getHeader("Authorization");

        if (authorizationHeader != null &&
                authorizationHeader.startsWith("Bearer ")) {

            String token = authorizationHeader.substring(7).trim();

            if (!token.isBlank()) {
                return token;
            }
        }

        Cookie[] cookies = request.getCookies();

        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if ("access_token".equals(cookie.getName())) {
                    String token = cookie.getValue();

                    if (token != null && !token.isBlank()) {
                        return token;
                    }
                }
            }
        }

        return null;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {

        String path = request.getServletPath();

        return path.equals("/auth/user/login") ||
                path.equals("/auth/user/signup") ||
                path.startsWith("/oauth2/") ||
                path.startsWith("/admin/login") ||
                path.startsWith("/login/") ||
                path.equals("/favicon.ico");
    }

    private void unauthorized(
            HttpServletResponse response,
            String message
    ) throws IOException {

        SecurityContextHolder.clearContext();

        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json");

        response.getWriter().write(
                "{\"error\":\"" + message + "\"}"
        );
    }
}