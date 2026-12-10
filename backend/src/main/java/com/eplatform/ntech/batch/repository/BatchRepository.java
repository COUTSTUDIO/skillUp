package com.eplatform.ntech.batch.repository;

import com.eplatform.ntech.batch.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BatchRepository extends JpaRepository<Batch, UUID> {
    List<Batch> findAllByInstructorIdOrderByCreatedAtDesc(UUID instructorId);
}
