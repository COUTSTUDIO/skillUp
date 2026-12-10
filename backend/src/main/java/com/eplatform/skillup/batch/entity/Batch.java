package com.eplatform.skillup.batch.entity;

import com.eplatform.skillup.instructor.entity.Instructor;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.student.entity.Student;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Batch {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false,length = 100)
    private String name;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name = "instructor_id",nullable = false)
    private Instructor instructor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course;

    @Column(length = 10)
    private String format;

    @ManyToMany
    @JoinTable(name="batch_students",joinColumns = @JoinColumn(name = "batch_id"),inverseJoinColumns = @JoinColumn(name = "student_id"))
    private Set<Student> students =new HashSet<>();

    @Column(nullable = false,updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate(){
        createdAt=LocalDateTime.now();
    }
}
