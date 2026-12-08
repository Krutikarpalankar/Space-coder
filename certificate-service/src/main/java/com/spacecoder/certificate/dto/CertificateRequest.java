package com.spacecoder.certificate.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CertificateRequest {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotNull(message = "Hackathon ID is required")
    private Long hackathonId;

    @NotBlank(message = "Hackathon title is required")
    @Size(max = 200, message = "Hackathon title must not exceed 200 characters")
    private String hackathonTitle;

    private Long teamId;

    @Size(max = 100, message = "Team name must not exceed 100 characters")
    private String teamName;

    @NotBlank(message = "Achievement is required")
    @Size(max = 100, message = "Achievement must not exceed 100 characters")
    private String achievement;
}