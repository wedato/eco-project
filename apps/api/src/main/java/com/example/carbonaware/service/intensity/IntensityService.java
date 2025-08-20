package com.example.carbonaware.service.intensity;

import com.example.carbonaware.domain.CarbonIntensityCache;
import com.example.carbonaware.domain.CarbonIntensityCacheId;
import com.example.carbonaware.repository.CarbonIntensityCacheRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZonedDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class IntensityService {

    private final IntensityProvider intensityProvider;
    private final CarbonIntensityCacheRepository intensityCacheRepository;

    @Transactional(readOnly = true)
    public CarbonIntensity getCurrentIntensity(String zone) {
        return intensityCacheRepository.findFirstByIdZoneOrderByIdTimestampUtcDesc(zone)
            .map(this::toDomain)
            .orElseGet(() -> {
                CarbonIntensity current = intensityProvider.getCurrentIntensity(zone);
                cacheIntensity(current);
                return current;
            });
    }

    @Cacheable(cacheNames = "intensity-forecast", key = "#zone + '-' + #hours")
    @Transactional(readOnly = true)
    public List<CarbonIntensity> getForecast(String zone, int hours) {
        ZonedDateTime now = ZonedDateTime.now();
        ZonedDateTime end = now.plusHours(hours);
        
        List<CarbonIntensityCache> cached = intensityCacheRepository.findForecast(zone, now, end);
        
        if (cached.isEmpty()) {
            List<CarbonIntensity> forecast = intensityProvider.getForecast(zone, hours);
            forecast.forEach(this::cacheIntensity);
            return forecast;
        }
        
        return cached.stream()
            .map(this::toDomain)
            .toList();
    }

    @Scheduled(fixedRate = 600000) // 10 minutes
    @Transactional
    public void refreshForecast() {
        // Pour le MVP, on ne rafraîchit que la zone par défaut (FR)
        getForecast("FR", 6);
    }

    private void cacheIntensity(CarbonIntensity intensity) {
        CarbonIntensityCache cache = new CarbonIntensityCache();
        CarbonIntensityCacheId id = new CarbonIntensityCacheId();
        id.setZone(intensity.zone());
        id.setTimestampUtc(intensity.timestampUtc());
        cache.setId(id);
        cache.setGPerKwh(intensity.gPerKwh());
        cache.setSource(intensity.source());
        intensityCacheRepository.save(cache);
    }

    private CarbonIntensity toDomain(CarbonIntensityCache cache) {
        return new CarbonIntensity(
            cache.getId().getZone(),
            cache.getId().getTimestampUtc(),
            cache.getGPerKwh(),
            cache.getSource()
        );
    }
}
