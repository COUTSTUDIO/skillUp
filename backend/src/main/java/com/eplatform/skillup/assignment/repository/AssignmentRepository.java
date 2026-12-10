package com.eplatform.skillup.assignment.repository;

import com.eplatform.skillup.assignment.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AssignmentRepository extends JpaRepository<Assignment, UUID> {
    List<Assignment>findAllByBatchIdOrderByCreatedAtDesc(UUID batchId);

    void deleteAllByBatchId(UUID batchId);
}
