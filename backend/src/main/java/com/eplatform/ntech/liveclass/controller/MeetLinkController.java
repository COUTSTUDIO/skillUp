package com.eplatform.ntech.liveclass.controller;

import com.eplatform.ntech.liveclass.dto.MeetLinkRequest;
import com.eplatform.ntech.liveclass.dto.MeetLinkResponse;
import com.eplatform.ntech.liveclass.service.LiveClassService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/instructor/meet-link")
public class MeetLinkController {

    private final LiveClassService liveClassService;

    public MeetLinkController(LiveClassService liveClassService) {
        this.liveClassService = liveClassService;
    }

    @PutMapping
    public MeetLinkResponse saveMeetLink(
            @RequestParam UUID instructorId,
            @Valid @RequestBody MeetLinkRequest request) {

        return liveClassService.saveMeetLink(instructorId, request);
    }

    @GetMapping
    public MeetLinkResponse getMeetLink(@RequestParam UUID instructorId) {
        return liveClassService.getMeetLink(instructorId);
    }
}