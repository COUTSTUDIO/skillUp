package com.eplatform.skillup.auth.enums;

public enum Role {
    ADMIN,
    STUDENT,
    VISITOR,
    INSTRUCTOR;
    @com.fasterxml.jackson.annotation.JsonCreator
    public static Role from(String value) {
        return Role.valueOf(value.toUpperCase());
    }
}
