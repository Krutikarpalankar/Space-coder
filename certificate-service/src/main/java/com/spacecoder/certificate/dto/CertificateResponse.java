package com.spacecoder.certificate.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CertificateResponse {

    private Long id;

    private String certificateNumber;

    private Long userId;

    private Long hackathonId;

    private String hackathonTitle;

    private Long teamId;

    private String teamName;

    private String achievement;

    private LocalDateTime issuedAt;

    private String certificateUrl;
}