package com.example.carbonaware.controller;

import com.example.carbonaware.service.reporting.BudgetStatus;
import com.example.carbonaware.service.reporting.ReportingService;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/budgets")
@RequiredArgsConstructor
@Validated
public class BudgetController {

    private final ReportingService reportingService;

    @GetMapping("/{repo}/{pr}")
    public BudgetStatus getBudget(
            @PathVariable @NotBlank String repo,
            @PathVariable @Min(1) int pr) {
        return reportingService.getBudgetStatus(repo, pr);
    }

    @PutMapping("/{repo}/{pr}")
    public void setBudget(
            @PathVariable @NotBlank String repo,
            @PathVariable @Min(1) int pr,
            @RequestBody @Min(0) int budgetCo2G) {
        reportingService.setBudget(repo, pr, budgetCo2G);
    }
}
