
package com.spacecoder.certificate.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TeamMemberResponse {

    private Long id;

    private Long teamId;

    private Long userId;

    private String role;

    private LocalDateTime joinedAt;
}
