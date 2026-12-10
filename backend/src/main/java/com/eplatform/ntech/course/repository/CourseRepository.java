package com.eplatform.ntech.course.repository;

import com.eplatform.ntech.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface CourseRepository extends JpaRepository<Course, UUID> {
    @Query("SELECT c FROM Course c WHERE c.id = :courseId")
    Course findCourseById(@Param("courseId") UUID courseId);

    List<Course> findAllByInstructorId(UUID instructorId);
}
