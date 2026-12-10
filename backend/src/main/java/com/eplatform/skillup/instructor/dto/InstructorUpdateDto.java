package com.eplatform.skillup.instructor.dto;

import com.eplatform.skillup.instructor.enums.InvitationStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;
import java.util.UUID;
import java.util.List;

@Data
public class InstructorUpdateDto {
    @NotBlank(message = "Instructor name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email address")
    private String email;

    private String phoneNumber;
    private String bio;
    private String specialization;
    private String profileImageUrl;
    private InvitationStatus status;
    private List<UUID> courseId;
    private List<@jakarta.validation.Valid CourseAssignmentRequest> courseAssignments;
}
