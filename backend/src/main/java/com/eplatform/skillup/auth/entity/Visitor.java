package com.eplatform.skillup.auth.entity;

import com.eplatform.skillup.auth.enums.Role;
import jakarta.persistence.*;
import lombok.Data;

import java.util.UUID;

@Entity
@Data
public class Visitor {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    private String name;
    private String email;
    private String phoneNumber;
    private boolean demoClassUsed;
    private boolean classTaken;
    @Enumerated(EnumType.STRING)
    private Role role;
}
