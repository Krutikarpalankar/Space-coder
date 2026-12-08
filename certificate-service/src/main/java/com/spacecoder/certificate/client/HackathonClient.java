
package com.spacecoder.certificate.client;

import com.spacecoder.certificate.dto.TeamMemberResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Arrays;
import java.util.List;

@Component
public class HackathonClient {

    private final RestClient restClient;

    public HackathonClient(
            @Value("${hackathon.service.url:http://localhost:8084}")
            String hackathonUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(hackathonUrl)
                .build();
    }

    // Get team members from Hackathon Service
    public List<TeamMemberResponse> getTeamMembers(
            Long hackathonId,
            Long teamId) {

        TeamMemberResponse[] response =
                restClient.get()
                        .uri(
                                "/api/hackathons/{hackathonId}/teams/{teamId}/members",
                                hackathonId,
                                teamId
                        )
                        .retrieve()
                        .body(TeamMemberResponse[].class);

        return response == null
                ? List.of()
                : Arrays.asList(response);
    }
}
