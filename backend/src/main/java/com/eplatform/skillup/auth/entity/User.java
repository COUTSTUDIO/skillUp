package com.eplatform.skillup.auth.entity;

import com.eplatform.skillup.auth.dto.SignUpRequest;
import com.eplatform.skillup.auth.enums.Role;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
        name = "users",
        indexes = {
                @Index(name = "idx_users_role", columnList = "role")
        }
)
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "email", nullable = false, unique = true, length = 255)
    private String email;

    @Column(name = "password_hash", length = 255)
    private String password;

    @Column(length = 10)
    private String phoneNumber;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false, length = 20)
    private Role role;

    @Enumerated(EnumType.STRING)
    @Column(name = "auth_provider", nullable = false, length = 20)
    private AuthProvider authProvider;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Column(name = "token_valid_from")
    private Instant tokenValidFrom;


    public enum AuthProvider {
        LOCAL,
        GOOGLE
    }


    public User(SignUpRequest signUpRequest, Role role) {
        this.fullName = signUpRequest.getFullName();
        this.email = signUpRequest.getEmail();
        this.password = signUpRequest.getPassword();
        this.role = role;
        this.authProvider = AuthProvider.LOCAL;
        this.tokenValidFrom = Instant.now();
    }


    public User(
            String fullName,
            String email,
            Role role,
            AuthProvider authProvider
    ) {
        this.fullName = fullName;
        this.email = email;
        this.password = null;
        this.role = role;
        this.authProvider = authProvider;
        this.tokenValidFrom = Instant.now();
    }


    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;

        if (this.tokenValidFrom == null) {
            this.tokenValidFrom = Instant.now();
        }
    }


    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }


    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority(
                        "ROLE_" + role.name()
                )
        );
    }


    @Override
    public @Nullable String getPassword() {
        return password;
    }


    @Override
    public String getUsername() {
        return email;
    }


    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }

        if (!(o instanceof User)) {
            return false;
        }

        User user = (User) o;

        return email != null && email.equals(user.email);
    }


    @Override
    public int hashCode() {
        return Objects.hash(email);
    }
}