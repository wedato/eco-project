package com.example.carbonaware.repository;

import com.example.carbonaware.domain.JobExecution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface JobExecutionRepository extends JpaRepository<JobExecution, UUID> {
    
    List<JobExecution> findByRepoAndPrNumberOrderByStartedAtDesc(String repo, Integer prNumber);
    
    Optional<JobExecution> findByCommitSha(String commitSha);
    
    @Query("""
        SELECT SUM(j.co2EmittedG) as totalCo2G, SUM(j.co2SavedG) as savedCo2G, COUNT(j) as runs
        FROM JobExecution j
        WHERE j.repo = :repo AND (:prNumber IS NULL OR j.prNumber = :prNumber)
        """)
    Optional<JobMetricsSummary> getMetricsSummary(String repo, Integer prNumber);
    
    interface JobMetricsSummary {
        Integer getTotalCo2G();
        Integer getSavedCo2G();
        Long getRuns();
    }
}
