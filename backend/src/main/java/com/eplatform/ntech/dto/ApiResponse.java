package com.eplatform.ntech.dto;

public record ApiResponse(
        boolean success,
        String message
) {}