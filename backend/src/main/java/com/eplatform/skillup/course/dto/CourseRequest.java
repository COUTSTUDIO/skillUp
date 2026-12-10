package com.eplatform.skillup.course.dto;

import com.eplatform.skillup.course.enums.Availability;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
public class CourseRequest {
    @NotBlank(message = "Title is required")
    String title;

    @NotBlank(message = "Category is required")
    String category;

    @NotBlank(message = "Description is required")
    String description;

    String image;

    @NotBlank(message = "Level is required")
    String level;

    @NotBlank(message = "Duration is required")
    String duration;

    @NotBlank(message = "Format is required")
    @Pattern(regexp = "^(ONLINE|OFFLINE|BOTH)$", message = "Format must be Online, Offline, or Both")
    private String format;

    @NotBlank(message = "Price is required")
    private String price;

    @NotEmpty(message = "At least one technology is required")
    private List<String> technologies;

    @NotEmpty(message = "At least one feature is required")
    private List<String> features;
    private Availability availability;
    private Boolean mentorShip;
    private Boolean careerSupport;
    private String demoVideo;

}
