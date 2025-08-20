package com.example.carbonaware.domain;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.GenericGenerator;

import java.math.BigDecimal;
import java.time.ZonedDateTime;
import java.util.UUID;

@Data
@Entity
@Table(name = "job_execution")
public class JobExecution {
    
    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    private UUID id;

    @Column(nullable = false)
    private String provider;

    @Column(nullable = false)
    private String repo;

    @Column(nullable = false)
    private String workflow;

    @Column(name = "job_name", nullable = false)
    private String jobName;

    @Column(name = "pr_number")
    private Integer prNumber;

    @Column(name = "commit_sha", nullable = false)
    private String commitSha;

    @Column(nullable = false)
    private String zone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private JobMode mode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private JobStatus status;

    @Column(name = "started_at", nullable = false)
    private ZonedDateTime startedAt;

    @Column(name = "finished_at")
    private ZonedDateTime finishedAt;

    @Column(name = "estimated_kwh", precision = 10, scale = 3)
    private BigDecimal estimatedKwh;

    @Column(name = "intensity_g_per_kwh_at_start", nullable = false)
    private Integer intensityGPerKwhAtStart;

    @Column(name = "co2_emitted_g", nullable = false)
    private Integer co2EmittedG;

    @Column(name = "co2_saved_g", nullable = false)
    private Integer co2SavedG = 0;

    @Column(name = "created_at")
    private ZonedDateTime createdAt = ZonedDateTime.now();
}
