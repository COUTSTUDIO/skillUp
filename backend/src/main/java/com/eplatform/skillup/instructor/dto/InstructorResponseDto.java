package com.eplatform.skillup.instructor.dto;

import com.eplatform.skillup.course.entity.Course;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InstructorResponseDto {
    private String name;
    private String email;
    private String phoneNumber;
    private String bio;
    private String specialization;
    private List<Course> courseList;
}
