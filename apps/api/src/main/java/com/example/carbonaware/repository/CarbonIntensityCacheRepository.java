package com.example.carbonaware.repository;

import com.example.carbonaware.domain.CarbonIntensityCache;
import com.example.carbonaware.domain.CarbonIntensityCacheId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.ZonedDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CarbonIntensityCacheRepository extends JpaRepository<CarbonIntensityCache, CarbonIntensityCacheId> {
    
    Optional<CarbonIntensityCache> findFirstByIdZoneOrderByIdTimestampUtcDesc(String zone);
    
    @Query("SELECT c FROM CarbonIntensityCache c WHERE c.id.zone = :zone AND c.id.timestampUtc >= :start AND c.id.timestampUtc <= :end ORDER BY c.id.timestampUtc")
    List<CarbonIntensityCache> findForecast(String zone, ZonedDateTime start, ZonedDateTime end);
}
