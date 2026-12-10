package com.eplatform.skillup.course.entity;

import com.eplatform.skillup.course.dto.CourseRequest;
import com.eplatform.skillup.course.enums.Availability;
import com.eplatform.skillup.instructor.entity.Instructor;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "instructor_id",
            nullable = true
    )
    private Instructor instructor;

    public Course(CourseRequest request) {
        this.title = request.getTitle();
        this.category = request.getCategory();
        this.description = request.getDescription();
        this.image = request.getImage();
        this.level = request.getLevel();
        this.duration = request.getDuration();
        this.format = request.getFormat();
        this.price = request.getPrice();
        this.technologies = request.getTechnologies();
        this.features = request.getFeatures();
        this.demoVideo = request.getDemoVideo();
    }

    private Boolean mentorShip;

    private Boolean careerSupport;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, length = 100)
    private String category;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(length = 100)
    private String image;

    @Column(nullable = false, length = 50)
    private String level;

    @Column(nullable = false, length = 100)
    private String duration;

    @Column(nullable = false, length = 50)
    private String format;

    @Column(name = "instructor_format", length = 10)
    private String instructorFormat;

    @Column(nullable = false, length = 100)
    private String price;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(nullable = false, columnDefinition = "json")
    private List<String> technologies;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(nullable = false, columnDefinition = "json")
    private List<String> features;

    @Column(length = 500)
    private String demoVideo;

    @Enumerated(EnumType.STRING)
    private Availability availability;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
