package com.eplatform.skillup.liveclass.service;

import com.eplatform.skillup.batch.entity.Batch;
import com.eplatform.skillup.batch.services.BatchService;
import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.instructor.repository.InstructorRepository;
import com.eplatform.skillup.liveclass.dto.LiveClassRequest;
import com.eplatform.skillup.liveclass.dto.LiveClassResponse;
import com.eplatform.skillup.liveclass.dto.MeetLinkRequest;
import com.eplatform.skillup.liveclass.dto.MeetLinkResponse;
import com.eplatform.skillup.liveclass.entity.LiveClass;
import com.eplatform.skillup.liveclass.repository.LiveClassRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class LiveClassService {

    private final LiveClassRepository liveClassRepository;
    private final BatchService batchService;
    private final InstructorRepository instructorRepository;

    public LiveClassService(LiveClassRepository liveClassRepository,
                            BatchService batchService,
                            InstructorRepository instructorRepository) {
        this.liveClassRepository = liveClassRepository;
        this.batchService = batchService;
        this.instructorRepository = instructorRepository;
    }

    // ---------- the instructor's single Meet link ----------

    public MeetLinkResponse saveMeetLink(UUID instructorId, MeetLinkRequest request) {
        Instructor instructor = findInstructor(instructorId);

        // No save() needed: the instructor is managed inside this transaction.
        instructor.setMeetLink(request.getMeetLink().trim());

        return new MeetLinkResponse(instructor.getMeetLink());
    }

    public MeetLinkResponse getMeetLink(UUID instructorId) {
        return new MeetLinkResponse(findInstructor(instructorId).getMeetLink());
    }

    // ---------- live classes ----------

    public LiveClassResponse scheduleClass(UUID instructorId, UUID batchId,
                                           LiveClassRequest request) {
        Batch batch = batchService.findOwnedBatch(instructorId, batchId);

        if (batch.getInstructor().getMeetLink() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Set your Google Meet link first (PUT /instructor/meet-link)");
        }

        if (!request.getEndTime().isAfter(request.getStartTime())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "End time must be after start time");
        }

        LiveClass liveClass = new LiveClass();
        liveClass.setBatch(batch);
        liveClass.setTitle(request.getTitle().trim());
        liveClass.setClassDate(request.getClassDate());
        liveClass.setStartTime(request.getStartTime());
        liveClass.setEndTime(request.getEndTime());

        return toResponse(liveClassRepository.save(liveClass));
    }

    // Classes that have not finished yet, soonest first.
    public List<LiveClassResponse> getUpcomingClasses(UUID instructorId, UUID batchId) {
        batchService.findOwnedBatch(instructorId, batchId);
        LocalDateTime now = LocalDateTime.now();

        return liveClassRepository.findAllByBatchIdOrderByClassDateAscStartTimeAsc(batchId)
                .stream()
                .filter(liveClass -> endsAfter(liveClass, now))
                .map(this::toResponse)
                .toList();
    }

    // Classes that have already finished, most recent first.
    public List<LiveClassResponse> getPastClasses(UUID instructorId, UUID batchId) {
        batchService.findOwnedBatch(instructorId, batchId);
        LocalDateTime now = LocalDateTime.now();

        return liveClassRepository.findAllByBatchIdOrderByClassDateAscStartTimeAsc(batchId)
                .stream()
                .filter(liveClass -> !endsAfter(liveClass, now))
                .map(this::toResponse)
                .sorted(Comparator.comparing(LiveClassResponse::getClassDate)
                        .thenComparing(LiveClassResponse::getStartTime)
                        .reversed())
                .toList();
    }

    // ---------- helpers ----------

    private Instructor findInstructor(UUID instructorId) {
        return instructorRepository.findById(instructorId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Instructor not found"));
    }

    // true if the class end (date + end time) is still in the future
    private boolean endsAfter(LiveClass liveClass, LocalDateTime now) {
        return LocalDateTime.of(liveClass.getClassDate(), liveClass.getEndTime()).isAfter(now);
    }

    private LiveClassResponse toResponse(LiveClass liveClass) {
        return new LiveClassResponse(
                liveClass.getId(),
                liveClass.getBatch().getId(),
                liveClass.getTitle(),
                liveClass.getClassDate(),
                liveClass.getStartTime(),
                liveClass.getEndTime(),
                liveClass.getBatch().getInstructor().getMeetLink(),
                liveClass.getCreatedAt()
        );
    }
}