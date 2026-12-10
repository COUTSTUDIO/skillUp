package com.eplatform.skillup.instructor.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class CourseAssignmentRequest {
    @NotNull
    private UUID courseId;

    @NotBlank
    @Pattern(regexp = "^(ONLINE|OFFLINE|BOTH)$", message = "Assignment format must be ONLINE, OFFLINE, or BOTH")
    private String format;
}
