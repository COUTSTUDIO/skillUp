package com.eplatform.skillup.batch.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
public class BatchRequest {
    @NotBlank(message = "Batch name is required")
    @Size(max=100,message = "Batch name must not exceed 100 characters")
    private String name;

    @NotNull(message = "Choose a course for this batch")
    private UUID courseId;

    @NotBlank(message = "Choose a batch format")
    @Pattern(regexp = "^(ONLINE|OFFLINE)$", message = "Batch format must be ONLINE or OFFLINE")
    private String format;
}
