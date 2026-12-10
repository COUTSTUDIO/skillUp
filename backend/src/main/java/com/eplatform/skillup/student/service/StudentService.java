package com.eplatform.skillup.student.service;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.enrollment.dto.EnrollmentResponse;
import com.eplatform.skillup.enrollment.entity.Enrollment;
import com.eplatform.skillup.enrollment.repository.EnrollmentRepository;
import com.eplatform.skillup.student.dto.StudentDashboardResponse;
import com.eplatform.skillup.student.dto.StudentProfileResponse;
import com.eplatform.skillup.student.dto.StudentUpdateRequest;
import com.eplatform.skillup.student.entity.Student;
import com.eplatform.skillup.student.repository.StudentRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class StudentService {
    private final StudentRepository studentRepository;
    private final EnrollmentRepository enrollmentRepository;
    public StudentService(StudentRepository studentRepository,EnrollmentRepository enrollmentRepository){
        this.studentRepository=studentRepository;
        this.enrollmentRepository=enrollmentRepository;
    }

    public StudentProfileResponse getProfile(User user){
        Student student=findStudent(user);
        return toProfile(student);
    }
    public StudentProfileResponse updateProfile(User user, StudentUpdateRequest request){
        Student student=findStudent(user);
        User studentUser = student.getUser();
        if(request.getFullName()!=null){
            studentUser.setFullName(request.getFullName().trim());
        }
        if(request.getPhoneNumber() != null){
            studentUser.setPhoneNumber(request.getPhoneNumber().trim());
        }
        return toProfile(student);
    }
    public List<EnrollmentResponse> getEnrollments(User user) {
        Student student = findStudent(user);

        return enrollmentRepository
                .findAllByStudentIdOrderByEnrolledAtDesc(student.getId())
                .stream()
                .map(this::toEnrollment)
                .toList();
    }
    public EnrollmentResponse getEnrollment(User user, UUID courseId){
        Student student = findStudent(user);
        Enrollment enrollment =
                enrollmentRepository.findByStudentIdAndCourseId(student.getId(), courseId);

        if (enrollment == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Enrolled course not found"
            );
        }

        return toEnrollment(enrollment);
    }
    public StudentDashboardResponse getDashboard(User user){
        Student student = findStudent(user);

        List<EnrollmentResponse> courses = enrollmentRepository
                .findAllByStudentIdOrderByEnrolledAtDesc(student.getId())
                .stream()
                .map(this::toEnrollment)
                .toList();

        return new StudentDashboardResponse(toProfile(student), courses);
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
    private StudentProfileResponse toProfile(Student student){
        User studentUser = student.getUser();
        return new StudentProfileResponse(
                student.getId(),
                studentUser.getFullName(),
                studentUser.getEmail(),
                studentUser.getPhoneNumber(),
                student.getCreatedAt()
        );
    }
    private EnrollmentResponse toEnrollment(Enrollment enrollment){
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
