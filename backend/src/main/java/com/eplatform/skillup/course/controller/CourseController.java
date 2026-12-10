package com.eplatform.skillup.course.controller;

import com.eplatform.skillup.course.dto.CourseRequest;
import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.course.service.CourseService;
import com.eplatform.skillup.dto.ApiResponse;
import jakarta.validation.Valid;
import org.apache.hc.client5.http.entity.mime.MultipartPart;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/courses")
public class CourseController {
    private final CourseService courseService;
    public CourseController(CourseService courseService){
        this.courseService=courseService;
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<CourseResponse>createCourse(@Valid @RequestPart CourseRequest request, @RequestPart MultipartFile thumbnail,@RequestPart MultipartFile demoVideo){
        CourseResponse response=courseService.createCourse(request,thumbnail,demoVideo);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/allCourse")
    public ResponseEntity<List<CourseResponse>>getAllCourses(){
        List<CourseResponse>courses=courseService.getAllCourses();
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseResponse>getCourseById(@PathVariable UUID id){
        CourseResponse response=courseService.getCourseById(id);
        return ResponseEntity.ok(response);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<CourseResponse>updateCourse(@PathVariable UUID id, @Valid @RequestPart CourseRequest request, @RequestPart MultipartFile thumbnail,@RequestPart MultipartFile demoVideo){
        CourseResponse response=courseService.updateCourse(id,request,thumbnail,demoVideo);
        return ResponseEntity.ok(response);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse>deleteCourse(@PathVariable UUID id){
        courseService.deleteCourse(id);
        ApiResponse response=new ApiResponse(true,"Course deleted successfully");
        return ResponseEntity.ok(response);
    }
}
