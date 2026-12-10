package com.eplatform.skillup.auth.service;

import com.eplatform.skillup.auth.dto.AuthResponseDto;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.repository.UserRepository;
import com.eplatform.skillup.security.service.JwtService;
import com.eplatform.skillup.student.entity.Student;
import com.eplatform.skillup.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

@Service
public class OauthAuthenticationService {
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    public OauthAuthenticationService(JwtService jwtService, UserRepository userRepository, StudentRepository studentRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
    }

    public AuthResponseDto.AuthenticationResult createOAuthAuthentication(
            User user
    ) {

        String accessToken =
                jwtService.generateAccessToken(user,15);

        /*
         * Set tokenValidFrom to the exact JWT issued time.
         */
        user.setTokenValidFrom(
                jwtService
                        .getIssuedAtFromToken(accessToken)
                        .toInstant()
        );
        if(!studentRepository.existsByUserId(user.getId())){
            studentRepository.save(new Student(user));
        }
        userRepository.save(user);
        String refreshToken = jwtService.createRefreshToken(user);

        return new AuthResponseDto.AuthenticationResult(
                accessToken,
                refreshToken,
                user
        );
    }
}
