package com.eplatform.ntech.attendance.dto;

import com.eplatform.ntech.attendance.entity.Attendance;
import com.eplatform.ntech.attendance.entity.AttendanceStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
public class AttendanceItemRequest {
    @NotNull(message = "Student id is required")
    private UUID studentId;

    @NotNull(message = "Status is required (PRESENT OR ABSENT)")
    private AttendanceStatus status;
}
