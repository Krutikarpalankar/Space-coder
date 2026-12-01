
package com.spacecoder.coding.repository;

import java.util.List;
import java.time.LocalDate;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spacecoder.coding.entity.Submissions;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
public interface SubmissionRepository extends JpaRepository<Submissions, Long> {

    Optional<Submissions> findBySubmissionIdAndUserId(
            Long submissionId, Long userId);

    List<Submissions> findByUserId(Long userId);

    long countByUserId(Long userId);

    long countByUserIdAndSubmissionStatus(
            Long userId, String submissionStatus);
    @Query("SELECT COUNT(DISTINCT s.problem.probId) " +
    	       "FROM Submissions s " +
    	       "WHERE s.userId = :userId " +
    	       "AND s.submissionStatus = :status")
    	long countDistinctSolvedProblems(
    	        @Param("userId") Long userId,
    	        @Param("status") String status);

@Query("SELECT DISTINCT FUNCTION('DATE', s.submittedAt) " +
       "FROM Submissions s " +
       "WHERE s.userId = :userId " +
       "AND s.submittedAt IS NOT NULL " +
       "ORDER BY FUNCTION('DATE', s.submittedAt) DESC")
List<java.sql.Date> findSubmissionDatesByUserId(
        @Param("userId") Long userId);

}
