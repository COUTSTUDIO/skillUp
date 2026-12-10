package com.eplatform.skillup.auth.service;

import com.eplatform.skillup.auth.dto.VisitorDto;
import com.eplatform.skillup.auth.dto.VisitorResponseDto;
import com.eplatform.skillup.auth.entity.Visitor;
import com.eplatform.skillup.auth.repository.VisitorRepository;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class VisitorService {
    private final VisitorRepository  visitorRepository;
    public VisitorService(VisitorRepository visitorRepository) {
        this.visitorRepository = visitorRepository;
    }
    public Visitor save(VisitorDto visitorDto) {
        try {
            if (visitorDto.getEmail() != null &&
                    visitorRepository.existsByEmail(visitorDto.getEmail())) {

                return visitorRepository.findByEmail(visitorDto.getEmail())
                        .orElseThrow(() -> new RuntimeException("Visitor not found"));
            }

            if (visitorDto.getPhoneNumber() != null &&
                    visitorRepository.existsByPhoneNumber(visitorDto.getPhoneNumber())) {

                return visitorRepository.findByPhoneNumber(visitorDto.getPhoneNumber())
                        .orElseThrow(() -> new RuntimeException("Visitor not found"));
            }
            Visitor visitor = new Visitor();
            visitor.setEmail(visitorDto.getEmail());
            visitor.setName(visitorDto.getName());
            visitor.setPhoneNumber(visitorDto.getPhoneNumber());
            visitor.setDemoClassUsed(false);
            VisitorResponseDto visitorResponseDto = new VisitorResponseDto();
            visitorRepository.save(visitor);
            return visitor;
        }catch (Exception e){
            throw new RuntimeException(e);
        }

    }
    public String requestDemoClass(UUID visitorId){
        Visitor visitor = visitorRepository.findById(visitorId).orElseThrow(()->new RuntimeException("Visitor not found"));
        if(visitor.isDemoClassUsed()){
            throw new RuntimeException("You already booked a demo class");
        }
        visitor.setDemoClassUsed(true);
        visitorRepository.save(visitor);
        return "Live demo class booked";
    }

}
