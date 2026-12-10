package com.eplatform.skillup.attendance.dto;

import com.eplatform.skillup.attendance.entity.AttendanceStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceResponse {
    private UUID studentId;
    private String studentName;
    private LocalDate attendanceDate;
    private AttendanceStatus status;
}
