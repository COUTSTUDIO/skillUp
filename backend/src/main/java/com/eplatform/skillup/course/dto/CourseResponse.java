package com.eplatform.skillup.course.dto;

import com.eplatform.skillup.course.entity.Course;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourseResponse {
    private UUID id;
    public CourseResponse(Course course){
        this.id = course.getId();
        this.category =  course.getCategory();
        this.title =  course.getTitle();
        this.description =  course.getDescription();
        this.demoVideo =  course.getDemoVideo();
        this.format =  course.getFormat();
        this.instructorFormat = course.getInstructorFormat();
        this.features =  course.getFeatures();
        this.image=  course.getImage();
        this.level = course.getLevel();
        this.price =  course.getPrice();
        this.technologies =  course.getTechnologies();
        this.duration =  course.getDuration();
        this.createdAt = course.getCreatedAt();
        this.updatedAt = course.getUpdatedAt();
    }
    private String title;

    private String category;

    private String description;

    private String image;

    private String level;

    private String duration;

    private String format;

    private String instructorFormat;

    private String price;

    private List<String> technologies;

    private List<String> features;

    private String demoVideo;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
