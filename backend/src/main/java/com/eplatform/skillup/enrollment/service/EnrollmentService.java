package com.eplatform.skillup.enrollment.service;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.course.repository.CourseRepository;
import com.eplatform.skillup.course.enums.CourseFormat;
import com.eplatform.skillup.enrollment.dto.EnrollmentResponse;
import com.eplatform.skillup.enrollment.entity.Enrollment;
import com.eplatform.skillup.enrollment.entity.EnrollmentStatus;
import com.eplatform.skillup.enrollment.repository.EnrollmentRepository;
import com.eplatform.skillup.student.entity.Student;
import com.eplatform.skillup.student.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
@Transactional
public class EnrollmentService {
    private final EnrollmentRepository enrollmentRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            StudentRepository studentRepository,
            CourseRepository courseRepository
    ) {
        this.enrollmentRepository = enrollmentRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }


    public EnrollmentResponse enroll(User user, UUID courseId, String phoneNumber, String format) {
        Student student = findStudent(user);

        if (enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), courseId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Already enrolled in this course"
            );
        }

        Course course = courseRepository.findCourseById(courseId);

        if (course == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Course not found"
            );
        }

        try {
            CourseFormat supported = CourseFormat.from(course.getFormat());
            CourseFormat selected = CourseFormat.from(format);
            if (selected == CourseFormat.BOTH || !supported.supports(selected)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selected format is not available for this course");
            }
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose a valid available course format");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setStatus(EnrollmentStatus.ACTIVE);
        enrollment.setProgress(0);
        enrollment.setPhoneNumber(phoneNumber);
        enrollment.setFormat(format);

        return toResponse(enrollmentRepository.save(enrollment));
    }


    public void withdraw(User user, UUID courseId) {
        Student student = findStudent(user);
        Enrollment enrollment =
                enrollmentRepository.findByStudentIdAndCourseId(student.getId(), courseId);

        if (enrollment == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Enrolled course not found"
            );
        }

        enrollmentRepository.delete(enrollment);
    }

    private Student findStudent(User user) {
        Student student = studentRepository.findByUserId(user.getId());

        if (student == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Student profile not found"
            );
        }

        return student;
    }

    private EnrollmentResponse toResponse(Enrollment enrollment) {
        var course = enrollment.getCourse();

        return new EnrollmentResponse(
                enrollment.getId(),
                course.getId(),
                course.getTitle(),
                course.getCategory(),
                course.getDescription(),
                course.getImage(),
                course.getLevel(),
                course.getDuration(),
                course.getFormat(),
                enrollment.getFormat(),
                course.getPrice(),
                enrollment.getProgress(),
                enrollment.getStatus(),
                enrollment.getEnrolledAt()
        );
    }
}
