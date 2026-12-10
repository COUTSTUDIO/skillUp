package com.eplatform.skillup.instructor.service;

import com.eplatform.skillup.email.service.EmailService;
import com.eplatform.skillup.instructor.entity.InstructorInvitation;
import com.eplatform.skillup.instructor.enums.InvitationStatus;
import com.eplatform.skillup.instructor.repository.InstructorInvitationRepository;
import com.eplatform.skillup.security.service.TokenService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
@Service
public class InstructorInvitationService {
    private final InstructorInvitationRepository invitationRepository;
    private final TokenService tokenService;
    private final EmailService emailService;
    public InstructorInvitationService(InstructorInvitationRepository invitationRepository, TokenService tokenService, EmailService emailService) {
        this.invitationRepository = invitationRepository;
        this.tokenService = tokenService;
        this.emailService = emailService;
    }

    public void invite(String email){
        String token = tokenService.generateToken();
        String tokenHash = tokenService.hashToken(token);
        InstructorInvitation invitation = new InstructorInvitation();

        invitation.setInstructorEmail(email);
        invitation.setTokenHash(tokenHash);
        invitation.setExpiresAt(
                LocalDateTime.now().plusHours(1)
        );
        invitation.setStatus(InvitationStatus.PENDING);
        invitationRepository.save(invitation);
        String invitationLink =
                "http://localhost:5173/instructor/accept?token=" + token;
        emailService.sendEmail(
                email,
                "Instructor Invitation",
                "You have been invited to join as an instructor.\n\n"
                        + "Accept the invitation using this link:\n"
                        + invitationLink
                        + "\n\n"
                        + "This invitation will expire in 24 hours."
        );
    }
    public InstructorInvitation checkToken(String token) {

        String tokenHash = tokenService.hashToken(token);

        InstructorInvitation invitation =
                invitationRepository.findByTokenHash(tokenHash)
                        .orElseThrow(() ->
                                new RuntimeException("Invalid invitation token")
                        );

        if (invitation.getStatus() != InvitationStatus.PENDING) {
            throw new RuntimeException("Invitation is no longer valid");
        }

        if (!invitation.getExpiresAt().isAfter(LocalDateTime.now())) {

            invitation.setStatus(InvitationStatus.EXPIRED);

            invitationRepository.save(invitation);

            throw new RuntimeException("Invitation has expired");
        }

        return invitation;
    }
}
