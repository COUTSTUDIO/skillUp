package com.eplatform.skillup.batch.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BatchStudentResponse {
    private UUID id;
    private String fullName;
    private String email;
    private String phoneNumber;
}
