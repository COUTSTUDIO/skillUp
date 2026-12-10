package com.eplatform.skillup.email.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired
    private JavaMailSender mailSender;
    @Value("${spring.mail.username}")
    private String fromEmailId;
    public void sendEmail(String toEmail, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        try{
            System.out.println("fromEmailId: " + fromEmailId);
        message.setFrom(fromEmailId);
        message.setTo(toEmail);
        System.out.println("Sending email to " + toEmail);
        message.setSubject(subject);
        message.setText(text);
        mailSender.send(message);
        }catch(Exception e){
            e.printStackTrace();
        }
    }
}
