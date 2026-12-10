package com.eplatform.skillup.admin.service;

import com.eplatform.skillup.TwilioService.WhatsappMessageService;
import com.eplatform.skillup.admin.dto.DemoClassDto;
import com.eplatform.skillup.admin.dto.InstructorDetailsDto;
import com.eplatform.skillup.admin.dto.StudentDetailsDto;
import com.eplatform.skillup.admin.dto.VisitorDetailsDto;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.entity.Visitor;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.repository.UserRepository;
import com.eplatform.skillup.auth.repository.VisitorRepository;
import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.email.service.EmailService;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.repository.InstructorRepository;
import com.eplatform.skillup.instructor.service.InstructorInvitationService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class AdminService {
    private final InstructorInvitationService instructorInvitationService;
    private final InstructorRepository instructorRepository;
    private final VisitorRepository visitorRepository;
    private final UserRepository userRepository;
    private final WhatsappMessageService  whatsappMessageService;
    private final EmailService emailService;
    public AdminService(
            InstructorInvitationService instructorInvitationService,
            InstructorRepository instructorRepository,
            VisitorRepository visitorRepository,
            UserRepository userRepository,
            WhatsappMessageService whatsappMessageService,
            EmailService emailService) {
        this.instructorInvitationService = instructorInvitationService;
        this.instructorRepository = instructorRepository;
        this.visitorRepository = visitorRepository;
        this.userRepository = userRepository;
        this.whatsappMessageService = whatsappMessageService;
        this.emailService = emailService;
    }

    public void OnBoardInstructor(String Email) {
        System.out.println("Instructor Invitation Service On Board Instructor" + Email);
        instructorInvitationService.invite(Email);
    }

    public List<VisitorDetailsDto> getAllVisitor() {
        return visitorRepository.findAll().stream().map((Visitor visitor) -> {
            VisitorDetailsDto visitorDetails = new VisitorDetailsDto();
            visitorDetails.setId(visitor.getId());
            visitorDetails.setName(visitor.getName());
            visitorDetails.setEmail(visitor.getEmail());
            visitorDetails.setPhoneNumber(visitor.getPhoneNumber());
            visitorDetails.setDemoClassTaken(visitor.isClassTaken());
            visitorDetails.setDemoClassUsed(visitor.isDemoClassUsed());
            return visitorDetails;
        }).toList();
    }
    public List<StudentDetailsDto> getAllUsers(Role role) {
        return userRepository.findByRole(role).stream().map((User user)->{
            StudentDetailsDto studentDetails = new StudentDetailsDto();
            studentDetails.setId(user.getId());
            studentDetails.setName(user.getFullName());
            studentDetails.setEmail(user.getEmail());
            studentDetails.setCreatedAt(user.getCreatedAt());
            if(user.getPhoneNumber()!=null){
                studentDetails.setPhone(user.getPhoneNumber());
            }
            return studentDetails;
        }).toList();
    }
    public String sendDemoClass(DemoClassDto demoClassDto) {
        String msg = "Hello! 👋\n\n" +
                "Your demo class is ready.\n\n" +
                "Join here: " + demoClassDto.getLink() + "\n\n" +
                "We look forward to seeing you!";
        try{
            whatsappMessageService.sendWhatsappMsg(demoClassDto.getPhoneNumber(),msg);
            emailService.sendEmail(demoClassDto.getEmail(),"Demo Class",msg);
        }catch (Exception e){
            throw  new RuntimeException(e);
        }
        return "message sent successfully";
    }

    @Transactional(readOnly = true)
    public List<InstructorDetailsDto> getAllInstructors() {
        return instructorRepository.findAll().stream()
                .map(instructor -> toInstructorDetailsDto(instructor, true))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<InstructorDetailsDto> getAllCoursesByInstructorId(UUID id) {
        return instructorRepository.findAllByCourses_Id(id).stream()
                .map(instructor -> toInstructorDetailsDto(instructor, false))
                .toList();
    }

    private InstructorDetailsDto toInstructorDetailsDto(Instructor instructor, boolean includeCourses) {
        InstructorDetailsDto dto = new InstructorDetailsDto(instructor.getUser());
        dto.setId(instructor.getId());
        dto.setBio(instructor.getBio());
        dto.setStatus(instructor.getStatus());
        dto.setSpecialization(instructor.getSpecialization());
        dto.setProfileImageUrl(instructor.getProfileImageUrl());
        if (includeCourses) {
            List<CourseResponse> courseResponses = instructor.getCourses() == null
                    ? List.of()
                    : instructor.getCourses().stream().map(CourseResponse::new).toList();
            dto.setCourseList(courseResponses);
        }
        return dto;
    }

}