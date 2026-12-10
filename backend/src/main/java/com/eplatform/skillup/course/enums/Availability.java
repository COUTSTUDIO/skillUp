package com.eplatform.skillup.course.enums;

public enum Availability {
    UPCOMING,
    AVAILABLE,
    ENDED;
    @com.fasterxml.jackson.annotation.JsonCreator
    public static Availability from(String value) {
        return Availability.valueOf(value.toUpperCase());
    }
}
