package com.example.carbonaware.domain;

import jakarta.persistence.*;
import lombok.Data;

import java.time.ZonedDateTime;

@Data
@Entity
@Table(name = "carbon_intensity_cache")
public class CarbonIntensityCache {

    @EmbeddedId
    private CarbonIntensityCacheId id;

    @Column(name = "g_per_kwh", nullable = false)
    private Integer gPerKwh;

    @Column(nullable = false)
    private String source;

    @Column(name = "created_at")
    private ZonedDateTime createdAt = ZonedDateTime.now();
}

@Data
@Embeddable
class CarbonIntensityCacheId {
    
    @Column(nullable = false)
    private String zone;

    @Column(name = "timestamp_utc", nullable = false)
    private ZonedDateTime timestampUtc;
}
