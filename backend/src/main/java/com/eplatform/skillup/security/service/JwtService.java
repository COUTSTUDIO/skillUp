package com.eplatform.skillup.security.service;

import com.eplatform.skillup.auth.entity.RefreshToken;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.repository.RefreshTokenRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.Date;

@Component
public class JwtService {
    private final TokenService tokenService;
    private final RefreshTokenRepository refreshTokenRepository;
    private static final long REFRESH_TOKEN_DAYS = 30;

    @Value("${jwt.secretKey}")
    private String jwtSecretKey;

    public JwtService(TokenService tokenService, RefreshTokenRepository refreshTokenRepository) {
        this.tokenService = tokenService;
        this.refreshTokenRepository = refreshTokenRepository;
    }

    /*
     * Create the signing key from the configured secret.
     */
    private SecretKey getSecretKey() {

        return Keys.hmacShaKeyFor(
                jwtSecretKey.getBytes(StandardCharsets.UTF_8)
        );
    }

    /*
     * Generate access token.
     *
     * Lifetime: 15 minutes.
     */
    public String generateAccessToken(User user,int expiryMinutes) {

        Date now = new Date();

        Date expiry = new Date(
                now.getTime() + (expiryMinutes * 60 * 1000)
        );

        return Jwts.builder()
                .subject(user.getEmail())

                .claim(
                        "userId",
                        user.getId().toString()
                )

                .issuedAt(now)
                .expiration(expiry)

                .signWith(getSecretKey())

                .compact();
    }

    /*
     * Parse and validate JWT.
     *
     * This method validates:
     *
     * 1. Signature
     * 2. Expiration
     * 3. JWT structure
     *
     * If anything is invalid, JJWT throws JwtException.
     */
    public Claims getClaims(String token) {

        return Jwts.parser()
                .verifyWith(getSecretKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    /*
     * Get email/username from JWT.
     */
    public String getUsernameFromToken(String token) {

        return getClaims(token)
                .getSubject();
    }

    /*
     * Get JWT issued-at timestamp.
     */
    public Date getIssuedAtFromToken(String token) {

        return getClaims(token)
                .getIssuedAt();
    }

    /*
     * Get JWT expiration timestamp.
     */
    public Date getExpirationFromToken(String token) {

        return getClaims(token)
                .getExpiration();
    }
    public String createRefreshToken(User user) {

        String rawToken =
                tokenService.generateToken();

        String tokenHash =
                tokenService.hashToken(rawToken);

        RefreshToken refreshToken =
                new RefreshToken(
                        tokenHash,
                        user,
                        LocalDateTime.now()
                                .plusDays(REFRESH_TOKEN_DAYS)
                );

        refreshTokenRepository.save(refreshToken);

        return rawToken;
    }
}