package com.eplatform.skillup.student.repository;

import com.eplatform.skillup.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface StudentRepository extends JpaRepository<Student, UUID> {
    Student findByUserId(UUID userId);
    boolean existsByUserId(UUID userId);
}