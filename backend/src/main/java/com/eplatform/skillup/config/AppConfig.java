package com.eplatform.skillup.config;

import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Configuration
public class AppConfig {

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }
    @Component
    @RequiredArgsConstructor
    public class AdminSeeder implements CommandLineRunner {

        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        @Value("${app.admin.email}")
        private String adminEmail;

        @Value("${app.admin.password}")
        private String adminPassword;

        @Override
        public void run(String... args) {

            if (userRepository.existsByEmail(adminEmail)) {
                return;
            }

            User admin = new User();

            admin.setFullName("System Admin");
            admin.setEmail(adminEmail);
            admin.setAuthProvider(User.AuthProvider.LOCAL);
            // Password is hashed before storing
            admin.setPassword(
                    passwordEncoder.encode(adminPassword)
            );

            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("Admin created: " + adminEmail);
        }
    }
}
