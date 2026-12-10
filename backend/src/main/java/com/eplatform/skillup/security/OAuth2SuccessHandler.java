package com.eplatform.skillup.security;

import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.service.OauthAuthenticationService;
import com.eplatform.skillup.security.service.CustomUserDetailsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Duration;

@Component
public class OAuth2SuccessHandler
        extends SimpleUrlAuthenticationSuccessHandler {

    private final CustomUserDetailsService userService;
    private final OauthAuthenticationService oauthAuthenticationService;

    public OAuth2SuccessHandler(
            CustomUserDetailsService userService,
            OauthAuthenticationService oauthAuthenticationService
    ) {
        this.userService = userService;
        this.oauthAuthenticationService =
                oauthAuthenticationService;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException {

        /*
         * =====================================================
         * 1. Get Google user
         * =====================================================
         */

        OAuth2User oauth2User =
                (OAuth2User) authentication.getPrincipal();

        String email =
                oauth2User.getAttribute("email");

        String name =
                oauth2User.getAttribute("name");


        if (email == null || email.isBlank()) {

            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Google account email not available"
            );

            return;
        }


        /*
         * =====================================================
         * 2. Find existing user or create Google user
         * =====================================================
         */

        User user =
                userService.findOrCreateOAuthUser(
                        email,
                        name,
                        Role.STUDENT
                );

        System.out.println(
                "OAuth user: " +
                        user.getEmail()
        );


        /*
         * =====================================================
         * 3. Generate access + refresh JWT
         * =====================================================
         */

        AuthResponseDto.AuthenticationResult result =
                oauthAuthenticationService
                        .createOAuthAuthentication(user);


        /*
         * =====================================================
         * 4. ACCESS TOKEN COOKIE
         * =====================================================
         *
         * Short-lived JWT.
         *
         * Path "/" because the JWT is used throughout
         * the application.
         */

        ResponseCookie accessCookie =
                ResponseCookie
                        .from(
                                "access_token",
                                result.accessToken()
                        )
                        .httpOnly(true)
                        .secure(false) // true in production HTTPS
                        .sameSite("Lax")
                        .path("/")
                        .maxAge(
                                Duration.ofMinutes(15)
                        )
                        .build();


        /*
         * =====================================================
         * 5. REFRESH TOKEN COOKIE
         * =====================================================
         *
         * Long-lived JWT.
         */

        ResponseCookie refreshCookie =
                ResponseCookie
                        .from(
                                "refresh_token",
                                result.refreshToken()
                        )
                        .httpOnly(true)
                        .secure(false) // true in production HTTPS
                        .sameSite("Lax")
                        .path("/auth/student")
                        .maxAge(
                                Duration.ofDays(30)
                        )
                        .build();


        /*
         * =====================================================
         * 6. Send both cookies
         * =====================================================
         */

        response.addHeader(
                HttpHeaders.SET_COOKIE,
                accessCookie.toString()
        );

        response.addHeader(
                HttpHeaders.SET_COOKIE,
                refreshCookie.toString()
        );


        /*
         * =====================================================
         * 7. Redirect to React
         * =====================================================
         *
         * Don't put user ID or JWT in the URL.
         */

        String redirectUrl =
                "http://localhost:5173/oauth2/success";

        getRedirectStrategy().sendRedirect(
                request,
                response,
                redirectUrl
        );
    }
}