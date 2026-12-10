package com.eplatform.skillup.attendance.controller;

import com.eplatform.skillup.attendance.dto.AttendanceRequest;
import com.eplatform.skillup.attendance.dto.AttendanceResponse;
import com.eplatform.skillup.attendance.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/instructor/batches/{batchId}/attendance")
public class AttendanceController {
    private final AttendanceService attendanceService;
    public AttendanceController(AttendanceService attendanceService){
        this.attendanceService=attendanceService;
    }
    @PostMapping
    public List<AttendanceResponse> markAttendance(
            @RequestParam UUID instructorId,
            @PathVariable UUID batchId,
            @Valid @RequestBody AttendanceRequest request) {

        return attendanceService.markAttendance(instructorId, batchId, request);
    }

    @GetMapping
    public List<AttendanceResponse> getAttendance(@RequestParam UUID instructorId, @PathVariable UUID batchId, @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)LocalDate date){
        return attendanceService.getAttendance(instructorId, batchId, date);
    }
}
