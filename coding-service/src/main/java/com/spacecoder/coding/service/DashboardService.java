
package com.spacecoder.coding.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import com.spacecoder.coding.dto.DashboardResponseDTO;
import com.spacecoder.coding.repository.SubmissionRepository;

@Service
public class DashboardService {

    @Autowired
    private SubmissionRepository submissionRepository;

    public DashboardResponseDTO getDashboardStats(Long userId) {

        DashboardResponseDTO response = new DashboardResponseDTO();

        long totalSubmissions =
                submissionRepository.countByUserId(userId);

        long acceptedSubmissions =
                submissionRepository.countByUserIdAndSubmissionStatus(
                        userId, "Accepted");

        response.setTotalSubmissions(totalSubmissions);

        long problemsSolved =
                submissionRepository.countDistinctSolvedProblems(
                        userId, "Accepted");

        response.setProblemsSolved(problemsSolved);

        if (totalSubmissions > 0) {
            double acceptanceRate =
                    (acceptedSubmissions * 100.0) / totalSubmissions;

            response.setAcceptanceRate(
                    Math.round(acceptanceRate * 100.0) / 100.0);
        } else {
            response.setAcceptanceRate(0.0);
        }

        response.setDayStreak(calculateDayStreak(userId));

        return response;
    }

private long calculateDayStreak(Long userId) {

    List<java.sql.Date> submissionDates =
            submissionRepository.findSubmissionDatesByUserId(userId);

    if (submissionDates.isEmpty()) {
        return 0;
    }

    LocalDate today = LocalDate.now();

    LocalDate latestDate =
            submissionDates.get(0).toLocalDate();

    // Streak is active if the latest submission was today or yesterday
    if (latestDate.isBefore(today.minusDays(1))) {
        return 0;
    }

    long streak = 1;

    LocalDate previousDate = latestDate;

    for (int i = 1; i < submissionDates.size(); i++) {

        LocalDate currentDate =
                submissionDates.get(i).toLocalDate();

        if (currentDate.equals(previousDate.minusDays(1))) {
            streak++;
            previousDate = currentDate;
        } else if (!currentDate.equals(previousDate)) {
            break;
        }
    }

    return streak;
}

}
