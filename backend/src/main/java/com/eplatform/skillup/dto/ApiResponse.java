package com.eplatform.skillup.dto;

public record ApiResponse(
        boolean success,
        String message
) {}