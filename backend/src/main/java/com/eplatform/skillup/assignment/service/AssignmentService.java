package com.eplatform.skillup.assignment.service;

import com.eplatform.skillup.assignment.dto.AssignmentFileResponse;
import com.eplatform.skillup.assignment.dto.AssignmentRequest;
import com.eplatform.skillup.assignment.dto.AssignmentResponse;
import com.eplatform.skillup.assignment.entity.Assignment;
import com.eplatform.skillup.assignment.entity.AssignmentFileType;
import com.eplatform.skillup.assignment.repository.AssignmentRepository;
import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.batch.services.BatchService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final BatchService batchService;
    private final Path uploadDir;

    public AssignmentService(AssignmentRepository assignmentRepository,
                             BatchService batchService,
                             @Value("${app.upload.dir:uploads}") String uploadDir) {
        this.assignmentRepository = assignmentRepository;
        this.batchService = batchService;
        this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
    }

    public AssignmentResponse createAssignment(UUID instructorId, UUID batchId,
                                               AssignmentRequest request) {
        Batch batch = batchService.findOwnedBatch(instructorId, batchId);

        MultipartFile file = request.getFile();
        if (file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "File is empty");
        }

        String originalFileName = StringUtils.getFilename(StringUtils.cleanPath(
                file.getOriginalFilename() == null ? "" : file.getOriginalFilename()));
        AssignmentFileType fileType = getFileType(originalFileName);

        String storedFileName = UUID.randomUUID() + "." + fileType.name().toLowerCase();
        storeFile(file, storedFileName);

        Assignment assignment = new Assignment();
        assignment.setBatch(batch);
        assignment.setTitle(request.getTitle().trim());
        assignment.setDescription(request.getDescription());
        assignment.setDueDate(request.getDueDate());
        assignment.setOriginalFileName(originalFileName);
        assignment.setStoredFileName(storedFileName);
        assignment.setFileType(fileType);
        assignment.setFileSize(file.getSize());

        return toResponse(assignmentRepository.save(assignment));
    }

    public List<AssignmentResponse> getAssignments(UUID instructorId, UUID batchId) {
        batchService.findOwnedBatch(instructorId, batchId);

        return assignmentRepository.findAllByBatchIdOrderByCreatedAtDesc(batchId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public AssignmentFileResponse getFile(UUID instructorId, UUID batchId, UUID assignmentId) {
        batchService.findOwnedBatch(instructorId, batchId);

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .filter(a -> a.getBatch().getId().equals(batchId))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Assignment not found in this batch"));

        Resource resource = new FileSystemResource(
                uploadDir.resolve(assignment.getStoredFileName()));
        if (!resource.exists()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "File not found on the server");
        }

        return new AssignmentFileResponse(
                resource,
                assignment.getOriginalFileName(),
                assignment.getFileType().getContentType());
    }

    private AssignmentFileType getFileType(String fileName) {
        int dot = fileName.lastIndexOf('.');
        String extension = dot == -1 ? "" : fileName.substring(dot + 1).toUpperCase();

        try {
            return AssignmentFileType.valueOf(extension);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Only PDF, DOC and DOCX files are allowed");
        }
    }

    private void storeFile(MultipartFile file, String storedFileName) {
        try {
            Files.createDirectories(uploadDir);
            file.transferTo(uploadDir.resolve(storedFileName));
        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR, "Could not store the file");
        }
    }

    private AssignmentResponse toResponse(Assignment assignment) {
        return new AssignmentResponse(
                assignment.getId(),
                assignment.getBatch().getId(),
                assignment.getTitle(),
                assignment.getDescription(),
                assignment.getDueDate(),
                assignment.getOriginalFileName(),
                assignment.getFileType(),
                assignment.getFileSize(),
                assignment.getCreatedAt()
        );
    }
}