
package com.spacecoder.certificate.client;

import com.spacecoder.certificate.dto.LeaderboardResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class LeaderboardClient {

    private final RestClient restClient;

    public LeaderboardClient(
            @Value("${leaderboard.service.url:http://localhost:8085}")
            String leaderboardUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(leaderboardUrl)
                .build();
    }

    // Get team ranking from Leaderboard Service
    public LeaderboardResponse getTeamRanking(
            Long hackathonId,
            Long teamId) {

        return restClient.get()
                .uri(
                    "/api/leaderboards/hackathon/{hackathonId}/team/{teamId}",
                    hackathonId,
                    teamId
                )
                .retrieve()
                .body(LeaderboardResponse.class);
    }
}
