package com.eplatform.ntech.auth.dto;


import com.eplatform.ntech.auth.entity.User;

public class AuthResponseDto {

    public record AuthenticationResult(
            String accessToken,
            String refreshToken,
            User user
    ) {

    }
}
