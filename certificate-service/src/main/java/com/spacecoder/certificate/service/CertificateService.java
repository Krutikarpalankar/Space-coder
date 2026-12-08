
package com.spacecoder.certificate.service;

import com.spacecoder.certificate.client.HackathonClient;
import com.spacecoder.certificate.client.LeaderboardClient;

import com.spacecoder.certificate.dto.CertificateRequest;
import com.spacecoder.certificate.dto.CertificateResponse;
import com.spacecoder.certificate.dto.LeaderboardResponse;
import com.spacecoder.certificate.dto.TeamMemberResponse;

import com.spacecoder.certificate.entity.Certificate;
import com.spacecoder.certificate.repository.CertificateRepository;

import jakarta.transaction.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class CertificateService {

    private final CertificateRepository certificateRepository;
    private final LeaderboardClient leaderboardClient;
    private final HackathonClient hackathonClient;

    public CertificateService(
            CertificateRepository certificateRepository,
            LeaderboardClient leaderboardClient,
            HackathonClient hackathonClient) {

        this.certificateRepository = certificateRepository;
        this.leaderboardClient = leaderboardClient;
        this.hackathonClient = hackathonClient;
    }

    // Generate Certificate after verifying membership and leaderboard
    @Transactional
    public CertificateResponse generateCertificate(
            CertificateRequest request) {

        if (request.getTeamId() == null) {
            throw new RuntimeException("Team ID is required");
        }

        // Check whether certificate already exists
        if (certificateRepository.existsByHackathonIdAndUserId(
                request.getHackathonId(),
                request.getUserId())) {

            throw new RuntimeException(
                    "Certificate already exists for this user and hackathon");
        }

        // Step 1: Verify user belongs to the requested team
        List<TeamMemberResponse> members =
                hackathonClient.getTeamMembers(
                        request.getHackathonId(),
                        request.getTeamId());

        boolean isTeamMember = members.stream()
                .anyMatch(member ->
                        Objects.equals(
                                member.getUserId(),
                                request.getUserId()));

        if (!isTeamMember) {
        	throw new ResponseStatusException(
        	        HttpStatus.FORBIDDEN,
        	        "User is not a member of this hackathon team"
        	);
        }

        // Step 2: Fetch actual team ranking
        LeaderboardResponse ranking =
                leaderboardClient.getTeamRanking(
                        request.getHackathonId(),
                        request.getTeamId());

        if (ranking == null) {
            throw new RuntimeException("Team ranking not found");
        }

        if (ranking.getRank() == null || ranking.getRank() <= 0) {
            throw new RuntimeException(
                    "Team does not have a finalized ranking");
        }

        // Step 3: Verify team details
        if (!request.getTeamId().equals(ranking.getTeamId())) {
            throw new RuntimeException(
                    "Team ID does not match leaderboard");
        }

        if (!request.getHackathonId().equals(ranking.getHackathonId())) {
            throw new RuntimeException(
                    "Hackathon ID does not match leaderboard");
        }

        if (request.getTeamName() != null &&
                !request.getTeamName().equalsIgnoreCase(
                        ranking.getTeamName())) {

            throw new RuntimeException(
                    "Team name does not match leaderboard");
        }

        // Step 4: Determine achievement using actual rank
        String achievement = switch (ranking.getRank()) {
            case 1 -> "WINNER";
            case 2 -> "RUNNER UP";
            case 3 -> "SECOND RUNNER UP";
            default -> "PARTICIPATION";
        };

        // Generate unique certificate number
        String certificateNumber =
                "CERT-" +
                LocalDateTime.now().getYear() +
                "-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();

        // Build certificate
        Certificate certificate =
                Certificate.builder()
                        .certificateNumber(certificateNumber)
                        .userId(request.getUserId())
                        .hackathonId(request.getHackathonId())
                        .hackathonTitle(request.getHackathonTitle())
                        .teamId(ranking.getTeamId())
                        .teamName(ranking.getTeamName())
                        .achievement(achievement)
                        .issuedAt(LocalDateTime.now())
                        .certificateUrl(
                                "/api/certificates/download/"
                                        + certificateNumber)
                        .build();

        return convertToResponse(
                certificateRepository.save(certificate));
    }

    // Get Certificate By ID
    public CertificateResponse getCertificateById(Long certificateId) {

        Certificate certificate =
                certificateRepository.findById(certificateId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certificate not found with id: "
                                                + certificateId));

        return convertToResponse(certificate);
    }

    // Get Certificate By Number
    public CertificateResponse getCertificateByNumber(
            String certificateNumber) {

        Certificate certificate =
                certificateRepository.findByCertificateNumber(
                        certificateNumber)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certificate not found with number: "
                                                + certificateNumber));

        return convertToResponse(certificate);
    }

    // Get User Certificates
    public List<CertificateResponse> getUserCertificates(Long userId) {

        return certificateRepository.findByUserId(userId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Get Hackathon Certificates
    public List<CertificateResponse> getHackathonCertificates(
            Long hackathonId) {

        return certificateRepository.findByHackathonId(hackathonId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Delete Certificate
    @Transactional
    public void deleteCertificate(Long certificateId) {

        Certificate certificate =
                certificateRepository.findById(certificateId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certificate not found with id: "
                                                + certificateId));

        certificateRepository.delete(certificate);
    }

    // Convert Entity to Response
    private CertificateResponse convertToResponse(
            Certificate certificate) {

        return CertificateResponse.builder()
                .id(certificate.getId())
                .certificateNumber(certificate.getCertificateNumber())
                .userId(certificate.getUserId())
                .hackathonId(certificate.getHackathonId())
                .hackathonTitle(certificate.getHackathonTitle())
                .teamId(certificate.getTeamId())
                .teamName(certificate.getTeamName())
                .achievement(certificate.getAchievement())
                .issuedAt(certificate.getIssuedAt())
                .certificateUrl(certificate.getCertificateUrl())
                .build();
    }
}
