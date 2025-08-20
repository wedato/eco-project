package com.example.carbonaware.service.reporting;

import com.example.carbonaware.domain.JobExecution;
import com.example.carbonaware.domain.JobMode;
import com.example.carbonaware.domain.JobStatus;
import com.example.carbonaware.domain.PrBudget;
import com.example.carbonaware.repository.JobExecutionRepository;
import com.example.carbonaware.repository.PrBudgetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.ZonedDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReportingService {

    private final JobExecutionRepository jobExecutionRepository;
    private final PrBudgetRepository prBudgetRepository;

    @Transactional
    public UUID reportJobExecution(JobExecutionReport report) {
        JobExecution execution = new JobExecution();
        execution.setProvider(report.provider());
        execution.setRepo(report.repo());
        execution.setWorkflow(report.workflow());
        execution.setJobName(report.jobName());
        execution.setPrNumber(report.prNumber());
        execution.setCommitSha(report.commitSha());
        execution.setZone(report.zone());
        execution.setMode(JobMode.valueOf(report.mode().toUpperCase()));
        execution.setStatus(JobStatus.valueOf(report.status().toUpperCase()));
        execution.setStartedAt(report.startedAt());
        execution.setFinishedAt(report.finishedAt());
        execution.setEstimatedKwh(report.estimatedKwh());
        execution.setIntensityGPerKwhAtStart(report.intensityAtStart());
        execution.setCo2EmittedG(report.co2EmittedG());
        execution.setCo2SavedG(report.co2SavedG());
        
        return jobExecutionRepository.save(execution).getId();
    }

    @Transactional(readOnly = true)
    public MetricsSummary getMetricsSummary(String repo, Integer prNumber) {
        return jobExecutionRepository.getMetricsSummary(repo, prNumber)
            .map(summary -> new MetricsSummary(
                summary.getTotalCo2G(),
                summary.getSavedCo2G(),
                summary.getRuns(),
                ZonedDateTime.now()
            ))
            .orElse(new MetricsSummary(0, 0, 0L, ZonedDateTime.now()));
    }

    @Transactional(readOnly = true)
    public BudgetStatus getBudgetStatus(String repo, int prNumber) {
        PrBudget budget = prBudgetRepository.findByRepoAndPrNumber(repo, prNumber)
            .orElse(null);
            
        if (budget == null) {
            return new BudgetStatus(0, BudgetStatusType.OK, 0);
        }
        
        int usedCo2G = getMetricsSummary(repo, prNumber).totalCo2G();
        int budgetCo2G = budget.getBudgetCo2G();
        
        BudgetStatusType status;
        if (usedCo2G >= budgetCo2G) {
            status = BudgetStatusType.OVER;
        } else if (usedCo2G >= budgetCo2G * 0.8) {
            status = BudgetStatusType.WARN;
        } else {
            status = BudgetStatusType.OK;
        }
        
        return new BudgetStatus(budgetCo2G, status, usedCo2G);
    }

    @Transactional
    public void setBudget(String repo, int prNumber, int budgetCo2G) {
        PrBudget budget = prBudgetRepository.findByRepoAndPrNumber(repo, prNumber)
            .orElse(new PrBudget());
            
        budget.setRepo(repo);
        budget.setPrNumber(prNumber);
        budget.setBudgetCo2G(budgetCo2G);
        
        prBudgetRepository.save(budget);
    }
}

record JobExecutionReport(
    String provider,
    String repo,
    String workflow,
    String jobName,
    Integer prNumber,
    String commitSha,
    String zone,
    String mode,
    String status,
    ZonedDateTime startedAt,
    ZonedDateTime finishedAt,
    BigDecimal estimatedKwh,
    int intensityAtStart,
    int co2EmittedG,
    int co2SavedG
) {}

record MetricsSummary(
    int totalCo2G,
    int savedCo2G,
    long runs,
    ZonedDateTime lastUpdated
) {}

record BudgetStatus(
    int budgetCo2G,
    BudgetStatusType status,
    int usedCo2G
) {}

enum BudgetStatusType {
    OK,
    WARN,
    OVER
}
