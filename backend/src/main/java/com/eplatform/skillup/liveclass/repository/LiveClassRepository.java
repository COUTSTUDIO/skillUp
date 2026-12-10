package com.eplatform.skillup.liveclass.repository;

import com.eplatform.skillup.liveclass.entity.LiveClass;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface LiveClassRepository extends JpaRepository<LiveClass, UUID> {
    List<LiveClass> findAllByBatchIdOrderByClassDateAscStartTimeAsc(UUID batchId);

    void deleteAllByBatchId(UUID batchId);
}