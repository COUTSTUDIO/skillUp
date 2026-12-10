package com.eplatform.skillup.instructor.repository;

import com.eplatform.skillup.instructor.entity.Instructor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface InstructorRepository extends JpaRepository<Instructor, UUID> {

    List<Instructor> findAllByCourses_Id(UUID id);

    Instructor findByUserId(UUID userId);
}
