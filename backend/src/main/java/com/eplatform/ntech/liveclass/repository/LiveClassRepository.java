package com.eplatform.ntech.liveclass.repository;

import com.eplatform.ntech.liveclass.entity.LiveClass;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface LiveClassRepository extends JpaRepository<LiveClass, UUID> {
    List<LiveClass> findAllByBatchIdOrderByClassDateAscStartTimeAsc(UUID batchId);

    void deleteAllByBatchId(UUID batchId);
}