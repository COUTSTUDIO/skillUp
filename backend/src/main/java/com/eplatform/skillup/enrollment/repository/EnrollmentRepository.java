package com.eplatform.skillup.enrollment.repository;

import com.eplatform.skillup.enrollment.entity.Enrollment;
import com.eplatform.skillup.enrollment.entity.EnrollmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface EnrollmentRepository extends JpaRepository<Enrollment, UUID> {
    boolean existsByStudentIdAndCourseId(UUID studentId, UUID courseId);
    List<Enrollment> findAllByStudentIdOrderByEnrolledAtDesc(UUID studentId);
    Enrollment findByStudentIdAndCourseId(UUID studentId, UUID courseId);
    List<Enrollment> findAllByCourseIdAndStatus(UUID courseId, EnrollmentStatus status);
}
