package com.eplatform.skillup.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class VisitorDetailsDto {
    private UUID id;
    private String name;
    private String email;
    private String phoneNumber;
    private boolean demoClassUsed;
    private boolean demoClassTaken;
}
