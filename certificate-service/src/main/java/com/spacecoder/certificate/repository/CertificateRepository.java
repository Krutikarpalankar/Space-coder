package com.spacecoder.certificate.repository;

import com.spacecoder.certificate.entity.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CertificateRepository
        extends JpaRepository<Certificate, Long> {

    Optional<Certificate> findByCertificateNumber(
            String certificateNumber
    );

    List<Certificate> findByUserId(
            Long userId
    );

    List<Certificate> findByHackathonId(
            Long hackathonId
    );

    Optional<Certificate> findByHackathonIdAndUserId(
            Long hackathonId,
            Long userId
    );

    boolean existsByHackathonIdAndUserId(
            Long hackathonId,
            Long userId
    );
}