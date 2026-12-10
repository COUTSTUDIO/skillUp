package com.eplatform.skillup.batch.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BatchResponse {
    private UUID id;
    private String name;
    private UUID courseId;
    private String courseTitle;
    private String format;
    private UUID instructorId;
    private LocalDateTime createdAt;
}
