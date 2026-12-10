package com.eplatform.skillup.enrollment.dto;

import com.eplatform.skillup.enrollment.entity.EnrollmentStatus;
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
public class EnrollmentResponse {
    private UUID id;
    private UUID courseId;
    private String title;
    private String category;
    private String description;
    private String image;
    private String level;
    private String duration;
    private String format;
    private String enrollmentFormat;
    private String price;
    private int progress;
    private EnrollmentStatus status;
    private LocalDateTime enrolledAt;
}
