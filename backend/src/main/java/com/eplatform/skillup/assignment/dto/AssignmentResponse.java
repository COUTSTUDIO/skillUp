package com.eplatform.skillup.assignment.dto;

import com.eplatform.skillup.assignment.entity.AssignmentFileType;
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
public class AssignmentResponse {
    private UUID id;
    private UUID batchId;
    private String title;
    private String description;
    private LocalDateTime dueDate;
    private String originalFileName;
    private AssignmentFileType fileType;
    private long fileSize;
    private LocalDateTime createdAt;
}
