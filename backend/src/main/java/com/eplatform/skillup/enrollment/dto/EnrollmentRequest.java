package com.eplatform.skillup.enrollment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EnrollmentRequest {
    @NotBlank
    @Pattern(regexp = "^[0-9]{10}$", message = "Enter a valid 10-digit phone number")
    private String phoneNumber;

    @NotBlank
    @Pattern(regexp = "^(ONLINE|OFFLINE)$", message = "Choose online or offline format")
    private String format;
}
