package com.eplatform.skillup.course.enums;

import java.util.Locale;

public enum CourseFormat {
    ONLINE,
    OFFLINE,
    BOTH;

    public static CourseFormat from(String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Course format is required");
        }
        String normalized = value.trim().toUpperCase(Locale.ROOT).replaceAll("[\\s/_-]+", "");
        if (normalized.equals("ONLINEOFFLINE") || normalized.equals("BOTH")) return BOTH;
        if (normalized.equals("ONLINE")) return ONLINE;
        if (normalized.equals("OFFLINE")) return OFFLINE;
        throw new IllegalArgumentException("Format must be ONLINE, OFFLINE, or BOTH");
    }

    public boolean supports(CourseFormat selected) {
        return this == BOTH || this == selected;
    }
}
