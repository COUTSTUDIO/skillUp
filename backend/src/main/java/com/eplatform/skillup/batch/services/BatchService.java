package com.eplatform.skillup.batch.services;

import com.eplatform.skillup.batch.dto.BatchRequest;
import com.eplatform.skillup.batch.dto.BatchResponse;
import com.eplatform.skillup.batch.dto.BatchStudentResponse;
import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.batch.repository.BatchRepository;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.repository.InstructorRepository;
import com.eplatform.skillup.student.entity.Student;
import com.eplatform.skillup.student.repository.StudentRepository;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.course.repository.CourseRepository;
import com.eplatform.skillup.course.enums.CourseFormat;
import com.eplatform.skillup.enrollment.entity.Enrollment;
import com.eplatform.skillup.enrollment.entity.EnrollmentStatus;
import com.eplatform.skillup.enrollment.repository.EnrollmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class BatchService {
    private final BatchRepository batchRepository;
    private final InstructorRepository instructorRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;

    public BatchService(BatchRepository batchRepository, InstructorRepository instructorRepository, StudentRepository studentRepository, CourseRepository courseRepository, EnrollmentRepository enrollmentRepository){
        this.batchRepository=batchRepository;
        this.instructorRepository=instructorRepository;
        this.studentRepository=studentRepository;
        this.courseRepository=courseRepository;
        this.enrollmentRepository=enrollmentRepository;
    }

    public BatchResponse createBatch(UUID instructorId, BatchRequest request){
        Instructor instructor = findInstructor(instructorId);
        Batch batch=new Batch();
        batch.setName(request.getName().trim());
        batch.setInstructor(instructor);
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
        if (course.getInstructor() == null || !course.getInstructor().getId().equals(instructorId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This course is not assigned to the instructor");
        }
        CourseFormat allowed = CourseFormat.from(course.getInstructorFormat() == null ? course.getFormat() : course.getInstructorFormat());
        CourseFormat requested = CourseFormat.from(request.getFormat());
        if (requested == CourseFormat.BOTH || !allowed.supports(requested)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This format is not assigned to the instructor for this course");
        }
        batch.setCourse(course);
        batch.setFormat(requested.name());
        return toResponse(batchRepository.save(batch));
    }

    public List<BatchResponse> getMyBatches(UUID instructorId){
        findInstructor(instructorId);
        return batchRepository.findAllByInstructorIdOrderByCreatedAtDesc(instructorId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public BatchResponse getBatch(UUID instructorId,UUID batchId){
        return toResponse(findOwnedBatch(instructorId,batchId));
    }

    public BatchStudentResponse addStudent(UUID instructorId,UUID batchId,UUID studentId){
        Batch batch=findOwnedBatch(instructorId,batchId);
        Student student=studentRepository.findById(studentId)
                .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found"));
        Enrollment enrollment = batch.getCourse() == null ? null : enrollmentRepository.findByStudentIdAndCourseId(studentId, batch.getCourse().getId());
        if (enrollment == null || batch.getFormat() == null || !batch.getFormat().equalsIgnoreCase(enrollment.getFormat())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Student is not enrolled in this batch's course");
        }

        if(batch.getStudents().contains(student)){
            throw new ResponseStatusException(HttpStatus.CONFLICT,"Student is already in the batch");
        }
        batch.getStudents().add(student);
        return toStudentResponse(student);
    }

    public List<BatchStudentResponse> getEligibleStudents(UUID instructorId, UUID batchId) {
        Batch batch = findOwnedBatch(instructorId, batchId);
        if (batch.getCourse() == null || batch.getFormat() == null) return List.of();
        return enrollmentRepository.findAllByCourseIdAndStatus(batch.getCourse().getId(), EnrollmentStatus.ACTIVE)
                .stream()
                .filter(enrollment -> batch.getFormat().equalsIgnoreCase(enrollment.getFormat()))
                .filter(enrollment -> !batch.getStudents().contains(enrollment.getStudent()))
                .map(enrollment -> toStudentResponse(enrollment.getStudent(), enrollment.getPhoneNumber()))
                .sorted(Comparator.comparing(BatchStudentResponse::getFullName))
                .toList();
    }

    public void removeStudent(UUID instructorId,UUID batchId, UUID studentId){
        Batch batch=findOwnedBatch(instructorId,batchId);
        boolean removed=batch.getStudents().removeIf(student -> student.getId().equals(studentId));
        if(!removed){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Student is not in the batch");
        }
    }

    public List<BatchStudentResponse>getBatchStudents(UUID instructorId,UUID batchId){
        Batch batch = findOwnedBatch(instructorId,batchId);
        return batch.getStudents()
                .stream()
                .map(this::toStudentResponse)
                .sorted(Comparator.comparing(BatchStudentResponse::getFullName))
                .toList();
    }

    private Instructor findInstructor(UUID instructorId){
        return instructorRepository.findById(instructorId)
                .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Instructor not found"));
    }

    public Batch findOwnedBatch(UUID instructorId,UUID batchId){
        Batch batch=batchRepository.findById(batchId)
                .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Batch not found"));
        if(!batch.getInstructor().getId().equals(instructorId)){
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,"This batch does not belong to the instructor");
        }
        return batch;
    }

    private BatchResponse toResponse(Batch batch){
        return new BatchResponse(batch.getId(), batch.getName(), batch.getCourse() == null ? null : batch.getCourse().getId(), batch.getCourse() == null ? null : batch.getCourse().getTitle(), batch.getFormat(), batch.getInstructor().getId(), batch.getCreatedAt());
    }

    private BatchStudentResponse toStudentResponse(Student student){
        return toStudentResponse(student, null);
    }

    private BatchStudentResponse toStudentResponse(Student student, String enrollmentPhone){
        return new BatchStudentResponse(student.getId(),
                student.getUser().getFullName(),
                student.getUser().getEmail(),
                enrollmentPhone == null ? student.getUser().getPhoneNumber() : enrollmentPhone);
    }

}
