package com.eplatform.skillup.auth.dto;


import com.eplatform.skillup.auth.entity.User;

public class AuthResponseDto {

    public record AuthenticationResult(
            String accessToken,
            String refreshToken,
            User user
    ) {

    }
}
