package com.eplatform.skillup.assignment.controller;

import com.eplatform.skillup.assignment.dto.AssignmentFileResponse;
import com.eplatform.skillup.assignment.dto.AssignmentRequest;
import com.eplatform.skillup.assignment.dto.AssignmentResponse;
import com.eplatform.skillup.assignment.service.AssignmentService;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/instructor/batches/{batchId}/assignments")
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public AssignmentResponse createAssignment(
            @RequestParam UUID instructorId,
            @PathVariable UUID batchId,
            @Valid @ModelAttribute AssignmentRequest request) {

        return assignmentService.createAssignment(instructorId, batchId, request);
    }

    @GetMapping
    public List<AssignmentResponse> getAssignments(
            @RequestParam UUID instructorId,
            @PathVariable UUID batchId) {

        return assignmentService.getAssignments(instructorId, batchId);
    }

    @GetMapping("/{assignmentId}/download")
    public ResponseEntity<Resource> downloadAssignment(
            @RequestParam UUID instructorId,
            @PathVariable UUID batchId,
            @PathVariable UUID assignmentId) {

        AssignmentFileResponse file =
                assignmentService.getFile(instructorId, batchId, assignmentId);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(file.getContentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename(file.getFileName()).build().toString())
                .body(file.getResource());
    }
}