package com.eplatform.skillup.instructor.controller;

import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.dto.ApiResponse;
import com.eplatform.skillup.instructor.dto.InstructorDto;
import com.eplatform.skillup.instructor.dto.InstructorUpdateDto;
import com.eplatform.skillup.instructor.entity.InstructorInvitation;
import com.eplatform.skillup.instructor.service.InstructorInvitationService;
import com.eplatform.skillup.instructor.service.InstructorService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/instructor")
public class InstructorController {
    private final InstructorService instructorService;
    private final InstructorInvitationService invitationService;
    public InstructorController(InstructorService instructorService, InstructorInvitationService invitationService, InstructorInvitationService invitationService1) {
        this.instructorService = instructorService;
        this.invitationService = invitationService1;
    }
    @GetMapping("/public/invitation/{token}")
    public ResponseEntity<ApiResponse> validateInvitation(
            @PathVariable
            @NotBlank(message = "Token is required")
            String token) {
        System.out.println(token);
        invitationService.checkToken(token);
        return ResponseEntity.ok(
                new ApiResponse(true, "Invitation is valid")
        );
    }
    @PostMapping("/public/register")
    public ResponseEntity<ApiResponse> register(
            @Valid @RequestBody InstructorDto instructorDto,@NotBlank @RequestParam String token) {
        instructorService.register(instructorDto,token);
        return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(new ApiResponse(
                            true,
                            "Instructor registered successfully"
                    ));
    }
    @PostMapping("/public/login")
    public ResponseEntity<String> login(@RequestBody InstructorDto instructorDto) {
        return ResponseEntity.status(HttpStatus.OK).body("success");
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> updateInstructor(
            @PathVariable UUID id,
            @Valid @RequestBody InstructorUpdateDto dto) {
        instructorService.updateInstructor(id, dto);
        return ResponseEntity.ok(new ApiResponse(true, "Instructor updated successfully"));
    }

    @GetMapping("/courses")
    public List<CourseResponse> getAssignedCourses(@RequestParam UUID instructorId) {
        return instructorService.getAssignedCourses(instructorId);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteInstructor(@PathVariable UUID id) {
        instructorService.deleteInstructor(id);
        return ResponseEntity.ok(new ApiResponse(true, "Instructor deleted successfully"));
    }
}
