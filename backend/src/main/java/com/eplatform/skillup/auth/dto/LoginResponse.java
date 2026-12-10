package com.eplatform.skillup.auth.dto;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;

import java.util.UUID;

public class LoginResponse {

    private UUID id;
    private String fullName;
    private String email;
    private String token;
    public LoginResponse() {
    }

    public LoginResponse(String token, User user) {
        this.id = user.getId();
        this.fullName = user.getFullName();
        this.email = user.getEmail();
        this.token = token;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }


}
