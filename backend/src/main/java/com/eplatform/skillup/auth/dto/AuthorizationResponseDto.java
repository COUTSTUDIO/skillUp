package com.eplatform.skillup.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthorizationResponseDto {
    private UUID id;
    private String name;
    private String email;
    private boolean authenticated;
}
