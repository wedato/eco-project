package com.example.carbonaware.service.intensity;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;

import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@ConditionalOnProperty(name = "app.intensity.source", havingValue = "DEMO")
public class DemoIntensityProvider implements IntensityProvider {

    private static final String SOURCE = "DEMO";
    private static final int BASE_INTENSITY = 100; // gCO2/kWh
    private static final int DAILY_VARIATION = 50; // +/- gCO2/kWh
    private static final int RANDOM_VARIATION = 20; // +/- gCO2/kWh

    @Override
    public CarbonIntensity getCurrentIntensity(String zone) {
        return generateIntensity(zone, ZonedDateTime.now());
    }

    @Override
    public List<CarbonIntensity> getForecast(String zone, int hours) {
        List<CarbonIntensity> forecast = new ArrayList<>();
        ZonedDateTime now = ZonedDateTime.now();
        
        for (int i = 0; i < hours; i++) {
            ZonedDateTime timestamp = now.plusHours(i);
            forecast.add(generateIntensity(zone, timestamp));
        }
        
        return forecast;
    }

    private CarbonIntensity generateIntensity(String zone, ZonedDateTime timestamp) {
        // Génère une courbe sinusoïdale sur 24h + variation aléatoire
        double hourOfDay = timestamp.getHour() + timestamp.getMinute() / 60.0;
        double dailyFactor = Math.sin(2 * Math.PI * (hourOfDay - 6) / 24); // Pic à 18h
        
        int intensity = BASE_INTENSITY + 
            (int) (DAILY_VARIATION * dailyFactor) +
            (int) (Math.random() * 2 * RANDOM_VARIATION - RANDOM_VARIATION);
        
        return new CarbonIntensity(
            zone,
            timestamp,
            Math.max(50, Math.min(300, intensity)), // Borne entre 50 et 300 gCO2/kWh
            SOURCE
        );
    }
}
