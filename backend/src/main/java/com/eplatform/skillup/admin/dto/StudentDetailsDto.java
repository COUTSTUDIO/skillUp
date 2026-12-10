package com.eplatform.skillup.admin.dto;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StudentDetailsDto {
    private UUID id;
    private String name;
    private String email;
    private String phone;
    private LocalDateTime createdAt;
}
