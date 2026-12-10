package com.eplatform.skillup.liveclass.controller;

import com.eplatform.skillup.liveclass.dto.LiveClassRequest;
import com.eplatform.skillup.liveclass.dto.LiveClassResponse;
import com.eplatform.skillup.liveclass.service.LiveClassService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/instructor/batches/{batchId}/live-classes")
public class LiveClassController {

    private final LiveClassService liveClassService;

    public LiveClassController(LiveClassService liveClassService) {
        this.liveClassService = liveClassService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LiveClassResponse scheduleClass(@RequestParam UUID instructorId, @PathVariable UUID batchId, @Valid @RequestBody LiveClassRequest request) {
        return liveClassService.scheduleClass(instructorId, batchId, request);
    }

    @GetMapping("/upcoming")
    public List<LiveClassResponse> getUpcomingClasses(@RequestParam UUID instructorId, @PathVariable UUID batchId) {
        return liveClassService.getUpcomingClasses(instructorId, batchId);
    }

    @GetMapping("/past")
    public List<LiveClassResponse> getPastClasses(@RequestParam UUID instructorId, @PathVariable UUID batchId) {
        return liveClassService.getPastClasses(instructorId, batchId);
    }
}