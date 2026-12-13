
package com.spacecoder.certificate.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LeaderboardResponse {

    private Long id;

    private Long hackathonId;

    private Long teamId;

    private String teamName;

    private String projectTitle;

    private Double totalScore;

    private Integer rank;
}
