package com.eplatform.skillup.student.dto;

import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class StudentUpdateRequest {
    @Size(min = 2, max = 150)
    private String fullName;
    @Size(max = 10,message = "Phone number must not exceed 10 characters")
    private String phoneNumber;
}