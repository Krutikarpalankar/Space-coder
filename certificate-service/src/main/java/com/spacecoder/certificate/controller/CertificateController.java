package com.spacecoder.certificate.controller;

import com.spacecoder.certificate.dto.CertificateRequest;
import com.spacecoder.certificate.dto.CertificateResponse;
import com.spacecoder.certificate.service.CertificatePdfService;
import com.spacecoder.certificate.service.CertificateService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certificates")
public class CertificateController {

    private final CertificateService certificateService;
    private final CertificatePdfService certificatePdfService;

    public CertificateController(
            CertificateService certificateService,
            CertificatePdfService certificatePdfService) {

        this.certificateService = certificateService;
        this.certificatePdfService = certificatePdfService;
    }

    // Generate Certificate
    @PostMapping
    public ResponseEntity<CertificateResponse> generateCertificate(
            @Valid @RequestBody CertificateRequest request) {

        CertificateResponse response =
                certificateService.generateCertificate(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED
        );
    }

    // Get Certificate By ID
    @GetMapping("/{certificateId}")
    public ResponseEntity<CertificateResponse> getCertificateById(
            @PathVariable Long certificateId) {

        return ResponseEntity.ok(
                certificateService.getCertificateById(
                        certificateId
                )
        );
    }

    // Get Certificate By Number
    @GetMapping("/number/{certificateNumber}")
    public ResponseEntity<CertificateResponse>
    getCertificateByNumber(
            @PathVariable String certificateNumber) {

        return ResponseEntity.ok(
                certificateService.getCertificateByNumber(
                        certificateNumber
                )
        );
    }

    // Get User Certificates
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<CertificateResponse>>
    getUserCertificates(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                certificateService.getUserCertificates(
                        userId
                )
        );
    }

    // Get Hackathon Certificates
    @GetMapping("/hackathon/{hackathonId}")
    public ResponseEntity<List<CertificateResponse>>
    getHackathonCertificates(
            @PathVariable Long hackathonId) {

        return ResponseEntity.ok(
                certificateService.getHackathonCertificates(
                        hackathonId
                )
        );
    }

    // Download Certificate PDF
    @GetMapping("/download/{certificateNumber}")
    public ResponseEntity<byte[]> downloadCertificate(
            @PathVariable String certificateNumber) {

        byte[] pdf =
                certificatePdfService.generateCertificatePdf(
                        certificateNumber
                );

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=certificate-"
                                + certificateNumber
                                + ".pdf"
                )
                .contentType(
                        MediaType.APPLICATION_PDF
                )
                .body(pdf);
    }

    // Delete Certificate
    @DeleteMapping("/{certificateId}")
    public ResponseEntity<Void> deleteCertificate(
            @PathVariable Long certificateId) {

        certificateService.deleteCertificate(
                certificateId
        );

        return ResponseEntity.noContent().build();
    }
}