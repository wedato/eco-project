package com.example.carbonaware.controller;

import com.example.carbonaware.service.decision.DecisionRequest;
import com.example.carbonaware.service.decision.DecisionService;
import com.example.carbonaware.service.decision.JobDecision;
import com.example.carbonaware.service.reporting.JobExecutionReport;
import com.example.carbonaware.service.reporting.ReportingService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/jobs")
@RequiredArgsConstructor
@Validated
public class JobController {

    private final DecisionService decisionService;
    private final ReportingService reportingService;

    @PostMapping("/decision")
    public JobDecision getDecision(@RequestBody @Valid DecisionRequest request) {
        return decisionService.makeDecision(request);
    }

    @PostMapping("/report")
    @ResponseStatus(HttpStatus.CREATED)
    public UUID reportExecution(@RequestBody @Valid JobExecutionReport report) {
        return reportingService.reportJobExecution(report);
    }

    @GetMapping("/metrics/summary")
    public MetricsSummaryResponse getMetricsSummary(
            @RequestParam @NotBlank String repo,
            @RequestParam(required = false) Integer pr) {
        var summary = reportingService.getMetricsSummary(repo, pr);
        return new MetricsSummaryResponse(
            summary.totalCo2G(),
            summary.savedCo2G(),
            summary.runs(),
            summary.lastUpdated()
        );
    }
}

record MetricsSummaryResponse(
    int totalCo2G,
    int savedCo2G,
    long runs,
    java.time.ZonedDateTime lastUpdated
) {}
