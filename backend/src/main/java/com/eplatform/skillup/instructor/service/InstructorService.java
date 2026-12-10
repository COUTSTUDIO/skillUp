package com.eplatform.skillup.instructor.service;

import com.eplatform.skillup.assignment.repository.AssignmentRepository;
import com.eplatform.skillup.attendance.repository.AttendanceRepository;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.repository.RefreshTokenRepository;
import com.eplatform.skillup.auth.repository.UserRepository;
import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.batch.repository.BatchRepository;
import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.course.enums.CourseFormat;
import com.eplatform.skillup.course.repository.CourseRepository;
import com.eplatform.skillup.instructor.dto.InstructorDto;
import com.eplatform.skillup.instructor.dto.InstructorUpdateDto;
import com.eplatform.skillup.instructor.dto.CourseAssignmentRequest;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.entity.InstructorInvitation;
import com.eplatform.skillup.instructor.enums.InvitationStatus;
import com.eplatform.skillup.instructor.repository.InstructorInvitationRepository;
import com.eplatform.skillup.instructor.repository.InstructorRepository;
import com.eplatform.skillup.liveclass.repository.LiveClassRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@Slf4j
public class InstructorService {
    private final InstructorInvitationRepository invitationRepository;
    private final InstructorRepository instructorRepository;
    private final InstructorInvitationService invitationService;
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final CourseRepository courseRepository;
    private final BatchRepository batchRepository;
    private final AssignmentRepository assignmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final LiveClassRepository liveClassRepository;
    private final PasswordEncoder passwordEncoder;

    public InstructorService(
            InstructorInvitationRepository invitationRepository,
            InstructorRepository instructorRepository,
            InstructorInvitationService invitationService,
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            CourseRepository courseRepository,
            BatchRepository batchRepository,
            AssignmentRepository assignmentRepository,
            AttendanceRepository attendanceRepository,
            LiveClassRepository liveClassRepository,
            PasswordEncoder passwordEncoder) {
        this.invitationRepository = invitationRepository;
        this.instructorRepository = instructorRepository;
        this.invitationService = invitationService;
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.courseRepository = courseRepository;
        this.batchRepository = batchRepository;
        this.assignmentRepository = assignmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.liveClassRepository = liveClassRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void register(InstructorDto instructorDto, String token) {
        InstructorInvitation invitation;
        try {
            invitation = invitationService.checkToken(token);
        } catch (Exception e) {
            throw new RuntimeException("Invalid or expired invitation");
        }

        String email = invitation.getInstructorEmail();
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Account already exists");
        }
        User user = new User();
        user.setEmail(email);
        user.setFullName(instructorDto.getName());
        user.setAuthProvider(User.AuthProvider.LOCAL);
        user.setPassword(
                passwordEncoder.encode(
                        instructorDto.getPassword()
                )
        );
        user.setRole(Role.INSTRUCTOR);
        user.setPhoneNumber(instructorDto.getPhoneNumber());
        userRepository.save(user);
        Instructor instructor = new Instructor();
        instructor.setUser(user);
        instructor.setStatus(InvitationStatus.ACTIVE);
        instructor.setBio(instructorDto.getBio());
        instructor.setSpecialization(instructorDto.getSpecialization());
        instructorRepository.save(instructor);
        invitation.setStatus(InvitationStatus.USED);
        invitation.setUsedAt(LocalDateTime.now());
        invitationRepository.save(invitation);
    }

    @Transactional
    public void deleteInstructor(UUID id) {
        Instructor instructor = instructorRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Instructor not found"));

        List<Course> courses = courseRepository.findAllByInstructorId(id);
        for (Course course : courses) {
            course.setInstructor(null);
        }
        if (!courses.isEmpty()) {
            courseRepository.saveAll(courses);
        }

        List<Batch> batches = batchRepository.findAllByInstructorIdOrderByCreatedAtDesc(id);
        for (Batch batch : batches) {
            UUID batchId = batch.getId();
            liveClassRepository.deleteAllByBatchId(batchId);
            attendanceRepository.deleteAllByBatchId(batchId);
            assignmentRepository.deleteAllByBatchId(batchId);
            batch.getStudents().clear();
            batchRepository.delete(batch);
        }

        User user = instructor.getUser();
        instructorRepository.delete(instructor);
        instructorRepository.flush();

        if (user != null) {
            refreshTokenRepository.deleteAllByUserId(user.getId());
            userRepository.delete(user);
        }
    }

    @Transactional
    public void updateInstructor(UUID id, InstructorUpdateDto dto) {
        Instructor instructor = instructorRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Instructor not found"));

        User user = instructor.getUser();
        if (user != null) {
            user.setFullName(dto.getName().trim());
            user.setEmail(dto.getEmail().trim().toLowerCase());
            if (dto.getPhoneNumber() != null) {
                String normalizedPhone = dto.getPhoneNumber().trim().replaceAll("[\\s()-]", "");
                if (normalizedPhone.startsWith("+91") && normalizedPhone.length() == 13) {
                    normalizedPhone = normalizedPhone.substring(3);
                } else if (normalizedPhone.startsWith("0") && normalizedPhone.length() == 11) {
                    normalizedPhone = normalizedPhone.substring(1);
                }
                if (normalizedPhone.length() > 10) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Phone number must be at most 10 digits");
                }
                user.setPhoneNumber(normalizedPhone.isBlank() ? null : normalizedPhone);
            }
            userRepository.save(user);
        }

        instructor.setBio(dto.getBio());
        instructor.setSpecialization(dto.getSpecialization());
        instructor.setProfileImageUrl(dto.getProfileImageUrl());
        if (dto.getStatus() != null) {
            instructor.setStatus(dto.getStatus());
        }
        instructorRepository.save(instructor);

        if (dto.getCourseAssignments() != null) {
            applyCourseAssignments(instructor, dto.getCourseAssignments());
        } else if (dto.getCourseId() != null) {
            Set<UUID> targetIds = new HashSet<>(dto.getCourseId());
            List<Course> currentlyAssigned = courseRepository.findAllByInstructorId(id);
            for (Course course : currentlyAssigned) {
                if (!targetIds.contains(course.getId())) {
                    course.setInstructor(null);
                    course.setInstructorFormat(null);
                }
            }
            if (!currentlyAssigned.isEmpty()) {
                courseRepository.saveAll(currentlyAssigned);
            }

            if (!targetIds.isEmpty()) {
                List<Course> toAssign = courseRepository.findAllById(targetIds);
                for (Course course : toAssign) {
                    course.setInstructor(instructor);
                    course.setInstructorFormat(CourseFormat.from(course.getFormat()).name());
                }
                courseRepository.saveAll(toAssign);
            }
        }
    }

    private void applyCourseAssignments(Instructor instructor, List<CourseAssignmentRequest> assignments) {
        java.util.Map<UUID, CourseFormat> requested = new java.util.LinkedHashMap<>();
        for (CourseAssignmentRequest assignment : assignments) {
            if (requested.put(assignment.getCourseId(), CourseFormat.from(assignment.getFormat())) != null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A course can only be assigned once");
            }
        }

        List<Course> current = courseRepository.findAllByInstructorId(instructor.getId());
        for (Course course : current) {
            if (!requested.containsKey(course.getId())) {
                course.setInstructor(null);
                course.setInstructorFormat(null);
            }
        }

        if (!requested.isEmpty()) {
            List<Course> targetCourses = courseRepository.findAllById(requested.keySet());
            if (targetCourses.size() != requested.size()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "One or more selected courses were not found");
            }
            for (Course course : targetCourses) {
                CourseFormat supported = CourseFormat.from(course.getFormat());
                CourseFormat assigned = requested.get(course.getId());
                if (assigned == CourseFormat.BOTH && supported != CourseFormat.BOTH || !supported.supports(assigned)) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Instructor format must be available for course " + course.getTitle());
                }
                course.setInstructor(instructor);
                course.setInstructorFormat(assigned.name());
            }
            courseRepository.saveAll(targetCourses);
        }
        courseRepository.saveAll(current);
    }

    @Transactional
    public List<CourseResponse> getAssignedCourses(UUID instructorId) {
        if (!instructorRepository.existsById(instructorId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Instructor not found");
        }
        return courseRepository.findAllByInstructorId(instructorId).stream()
                .map(CourseResponse::new)
                .toList();
    }

    public void createCourse() {
    }

    public void updateCourse() {
    }

    public void deleteCourse() {
    }
}
