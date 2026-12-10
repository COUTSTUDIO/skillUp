package com.eplatform.skillup.liveclass.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LiveClassResponse {
    private UUID id;
    private UUID batchId;
    private String title;
    private LocalDate classDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String meetLink;
    private LocalDateTime createdAt;
}