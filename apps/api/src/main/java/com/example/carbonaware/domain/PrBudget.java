package com.example.carbonaware.domain;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.GenericGenerator;

import java.time.ZonedDateTime;
import java.util.UUID;

@Data
@Entity
@Table(name = "pr_budget")
public class PrBudget {
    
    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    private UUID id;

    @Column(nullable = false)
    private String repo;

    @Column(name = "pr_number", nullable = false)
    private Integer prNumber;

    @Column(name = "budget_co2_g", nullable = false)
    private Integer budgetCo2G;

    @Column(name = "created_at")
    private ZonedDateTime createdAt = ZonedDateTime.now();
}
