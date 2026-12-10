package com.eplatform.skillup.batch.controller;

import com.eplatform.skillup.batch.dto.BatchResponse;
import com.eplatform.skillup.batch.dto.BatchRequest;
import com.eplatform.skillup.batch.dto.BatchStudentResponse;
import com.eplatform.skillup.batch.services.BatchService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/instructor/batches")
public class BatchController {

    private final BatchService batchService;
    public BatchController(BatchService batchService) {
        this.batchService = batchService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BatchResponse createBatch(
            @RequestParam UUID instructorId,
            @Valid @RequestBody BatchRequest request) {
        return batchService.createBatch(instructorId, request);
    }

    @GetMapping
    public List<BatchResponse> getMyBatched(@RequestParam UUID instructorId){
        return batchService.getMyBatches(instructorId);
    }

    @GetMapping("/{batchId}")
    public BatchResponse getBatch(@RequestParam UUID instructorId,
                                  @PathVariable UUID batchId){
        return batchService.getBatch(instructorId,batchId);
    }

    @GetMapping("/{batchId}/students")
    public List<BatchStudentResponse> getBatchStudents(@RequestParam UUID instructorId,@PathVariable UUID batchId){
        return batchService.getBatchStudents(instructorId,batchId);
    }

    @GetMapping("/{batchId}/eligible-students")
    public List<BatchStudentResponse> getEligibleStudents(@RequestParam UUID instructorId, @PathVariable UUID batchId) {
        return batchService.getEligibleStudents(instructorId, batchId);
    }

    @PostMapping("/{batchId}/students/{studentId}")
    @ResponseStatus(HttpStatus.CREATED)
    public BatchStudentResponse addStudent(@RequestParam UUID instructorId,@PathVariable UUID batchId,@PathVariable UUID studentId){
        return batchService.addStudent(instructorId,batchId,studentId);
    }

    @DeleteMapping("/{batchId}/students/{studentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeStudent(@RequestParam UUID instructorId,@PathVariable UUID batchId,@PathVariable UUID studentId){
        batchService.removeStudent(instructorId, batchId, studentId);
    }

}
