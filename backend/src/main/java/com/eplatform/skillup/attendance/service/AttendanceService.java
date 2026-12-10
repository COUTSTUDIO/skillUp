package com.eplatform.skillup.attendance.service;

import com.eplatform.skillup.attendance.dto.AttendanceItemRequest;
import com.eplatform.skillup.attendance.dto.AttendanceRequest;
import com.eplatform.skillup.attendance.dto.AttendanceResponse;
import com.eplatform.skillup.attendance.entity.Attendance;
import com.eplatform.skillup.attendance.repository.AttendanceRepository;
import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.batch.services.BatchService;
import com.eplatform.skillup.student.entity.Student;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Collection;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@Transactional
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final BatchService batchService;

    public AttendanceService(AttendanceRepository attendanceRepository,
                             BatchService batchService) {
        this.attendanceRepository = attendanceRepository;
        this.batchService = batchService;
    }

    public List<AttendanceResponse> markAttendance(UUID instructorId, UUID batchId,
                                                   AttendanceRequest request) {
        Batch batch = batchService.findOwnedBatch(instructorId, batchId);

        Map<UUID, Student> batchStudents = new HashMap<>();
        for (Student student : batch.getStudents()) {
            batchStudents.put(student.getId(), student);
        }

        Map<UUID, Attendance> records = new HashMap<>();
        for (Attendance saved : attendanceRepository
                .findAllByBatchIdAndAttendanceDate(batchId, request.getDate())) {
            records.put(saved.getStudent().getId(), saved);
        }

        for (AttendanceItemRequest item : request.getRecords()) {
            Student student = batchStudents.get(item.getStudentId());
            if (student == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Student " + item.getStudentId() + " is not in this batch");
            }

            Attendance attendance = records.get(item.getStudentId());
            if (attendance == null) {
                attendance = new Attendance();
                attendance.setBatch(batch);
                attendance.setStudent(student);
                attendance.setAttendanceDate(request.getDate());
                records.put(item.getStudentId(), attendance);
            }
            attendance.setStatus(item.getStatus());
        }

        return toSortedResponses(attendanceRepository.saveAll(records.values()));
    }

    public List<AttendanceResponse> getAttendance(UUID instructorId, UUID batchId,
                                                  LocalDate date) {
        batchService.findOwnedBatch(instructorId, batchId);

        return toSortedResponses(
                attendanceRepository.findAllByBatchIdAndAttendanceDate(batchId, date));
    }

    private List<AttendanceResponse> toSortedResponses(Collection<Attendance> records) {
        return records.stream()
                .map(this::toResponse)
                .sorted(Comparator.comparing(AttendanceResponse::getStudentName))
                .toList();
    }

    private AttendanceResponse toResponse(Attendance attendance) {
        return new AttendanceResponse(
                attendance.getStudent().getId(),
                attendance.getStudent().getUser().getFullName(),
                attendance.getAttendanceDate(),
                attendance.getStatus()
        );
    }
}