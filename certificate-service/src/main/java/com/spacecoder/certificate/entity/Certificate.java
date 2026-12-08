package com.spacecoder.certificate.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "certificates",
        uniqueConstraints = {
                @UniqueConstraint(
                        columnNames = {"certificate_number"}
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Certificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "certificate_number",
            nullable = false,
            unique = true,
            length = 100
    )
    private String certificateNumber;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "hackathon_id", nullable = false)
    private Long hackathonId;

    @Column(name = "hackathon_title", nullable = false, length = 200)
    private String hackathonTitle;

    @Column(name = "team_id")
    private Long teamId;

    @Column(name = "team_name", length = 100)
    private String teamName;

    @Column(nullable = false, length = 100)
    private String achievement;

    @Column(nullable = false)
    private LocalDateTime issuedAt;

    @Column(length = 500)
    private String certificateUrl;
}