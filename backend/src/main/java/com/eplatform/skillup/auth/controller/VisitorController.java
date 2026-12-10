package com.eplatform.skillup.auth.controller;

import com.eplatform.skillup.auth.dto.VisitorDto;
import com.eplatform.skillup.auth.dto.VisitorResponseDto;
import com.eplatform.skillup.auth.entity.Visitor;
import com.eplatform.skillup.auth.service.VisitorService;
import com.eplatform.skillup.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/public/visitor")
public class VisitorController {
    private final VisitorService visitorService;

    public VisitorController(VisitorService visitorService) {
        this.visitorService = visitorService;
    }
    @PostMapping("/register")
    public ResponseEntity<VisitorResponseDto> createVisitor(@RequestBody VisitorDto visitorDto) {
        Visitor visitor =  visitorService.save(visitorDto);
        return ResponseEntity.ok().body(new VisitorResponseDto(visitor.getId()));
    }
    @PostMapping("/demoClass")
    public ResponseEntity<ApiResponse> createDemoClass(@RequestParam UUID id) {
       String msg= visitorService.requestDemoClass(id);
       return ResponseEntity.ok().body(new ApiResponse(true,msg));
    }
}
