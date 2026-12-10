package com.eplatform.ntech.auth.repository;

import com.eplatform.ntech.auth.entity.User;
import com.eplatform.ntech.auth.entity.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface VisitorRepository extends JpaRepository<Visitor, UUID> {
    Optional<Visitor> findByEmail(String email);
    Optional<Visitor> findByPhoneNumber(String PhoneNumber);
    boolean existsByEmail(String email);
    boolean existsByPhoneNumber(String phoneNumber);
}
