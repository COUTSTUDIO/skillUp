package com.eplatform.skillup.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import jdk.jshell.Snippet;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
public class VisitorResponseDto {
    private UUID id;

    public VisitorResponseDto(UUID id) {
        this.id = id;
    }
}
