package com.eplatform.skillup.attendance.entity;

import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.student.entity.Student;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "attendance",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_attendance_batch_student_date",
                columnNames = {"batch_id", "student_id", "attendance_date"}
        )
)
@Getter
@Setter
@NoArgsConstructor
public class Attendance{

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="batch_id",nullable = false)
    private Batch batch;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="student_id",nullable = false)
    private Student student;

    @Column(name="attendance_date", nullable = false)
    private LocalDate attendanceDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false,length = 10)
    private AttendanceStatus status;

    @Column(nullable = false,updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate(){
        createdAt = LocalDateTime.now();
    }
}
