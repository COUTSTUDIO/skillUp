package com.eplatform.skillup.auth.dto;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class VisitorDto {
    @NotBlank(message = "Name is required")
    private String name;
    @Size(max=40, message = "max 40 char allowed")
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email address")
    private String email;
    @NotBlank(message = "Phone number is required")
    @Pattern(
            regexp = "^\\+[1-9][0-9]{7,14}$",
            message = "Invalid phone number. Use country code, e.g. +919876543210"
    )
    private String phoneNumber;
}
