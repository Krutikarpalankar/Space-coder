
package com.spacecoder.coding.dto;

import lombok.Data;

@Data
public class DashboardResponseDTO {

    private long problemsSolved;

    private long totalSubmissions;

    private double acceptanceRate;

    private long dayStreak;
}
