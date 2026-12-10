package com.eplatform.ntech.student.dto;

import com.eplatform.ntech.enrollment.dto.EnrollmentResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StudentDashboardResponse {
    private StudentProfileResponse profile;
    private List<EnrollmentResponse> courses;
}