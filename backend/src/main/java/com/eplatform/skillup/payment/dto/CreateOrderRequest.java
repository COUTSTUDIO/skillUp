package com.eplatform.skillup.payment.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;
@Getter
@Setter
public class CreateOrderRequest {
    @NotNull
    private UUID courseId;

    @NotBlank
    @Pattern(regexp = "^[0-9]{10}$", message = "Enter a valid 10-digit phone number")
    private String phoneNumber;

    @NotBlank
    @Pattern(regexp = "^(ONLINE|OFFLINE)$", message = "Choose online or offline format")
    private String format;
}
