package com.eplatform.skillup.admin.dto;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.enums.InvitationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class InstructorDetailsDto {
        private UUID id;
        private String fullName;
        private String email;
        private String phoneNumber;
        public InstructorDetailsDto(User user){
            this.fullName=user.getFullName();
            this.email=user.getEmail();
            this.phoneNumber= user.getPhoneNumber();

        }
    public InstructorDetailsDto(Instructor instructor) {

        User user = instructor.getUser();

        this.id = instructor.getId();
        this.fullName = user.getFullName();
        this.email = user.getEmail();
        this.phoneNumber = user.getPhoneNumber();

        this.status = instructor.getStatus();
        this.specialization = instructor.getSpecialization();
        this.bio = instructor.getBio();
        this.profileImageUrl = instructor.getProfileImageUrl();
        List<CourseResponse> courseResponses = instructor.getCourses() == null
                ? List.of()
                : instructor.getCourses().stream().map(CourseResponse::new).toList();
        this.courseList = courseResponses;
        }
        private InvitationStatus status;
        private String specialization;
        private String bio;
        private String profileImageUrl;
        private List<CourseResponse> courseList;

}
