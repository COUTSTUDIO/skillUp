package com.eplatform.skillup.batch.repository;

import com.eplatform.skillup.batch.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BatchRepository extends JpaRepository<Batch, UUID> {
    List<Batch> findAllByInstructorIdOrderByCreatedAtDesc(UUID instructorId);
}
