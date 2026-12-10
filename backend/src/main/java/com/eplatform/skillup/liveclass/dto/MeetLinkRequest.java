package com.eplatform.skillup.liveclass.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class MeetLinkRequest {

    @NotBlank(message = "Google Meet link is required")
    @Pattern(regexp = "^https://meet\\.google\\.com/\\S+$",
            message = "Enter a valid Google Meet link")
    private String meetLink;
}