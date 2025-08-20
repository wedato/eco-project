package com.example.carbonaware.service.co2;

import com.example.carbonaware.service.intensity.IntensityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.ZonedDateTime;

@Service
@RequiredArgsConstructor
public class Co2Service {

    private final IntensityService intensityService;

    /**
     * Calcule les émissions CO2 pour une exécution
     * @param kwh Consommation électrique en kWh
     * @param intensityGPerKwh Intensité carbone en gCO2/kWh
     * @return Émissions en grammes de CO2
     */
    public int calculateEmissions(BigDecimal kwh, int intensityGPerKwh) {
        return kwh.multiply(BigDecimal.valueOf(intensityGPerKwh))
            .setScale(0, RoundingMode.HALF_UP)
            .intValue();
    }

    /**
     * Calcule le CO2 évité par rapport à une exécution immédiate
     * @param kwh Consommation électrique en kWh
     * @param baselineTimestamp Timestamp de l'exécution immédiate
     * @param actualTimestamp Timestamp de l'exécution effective
     * @param zone Zone géographique
     * @return Grammes de CO2 évités
     */
    public int calculateSavings(BigDecimal kwh, ZonedDateTime baselineTimestamp, ZonedDateTime actualTimestamp, String zone) {
        // Récupère les intensités aux deux timestamps
        int baselineIntensity = intensityService.getCurrentIntensity(zone).gPerKwh();
        int actualIntensity = intensityService.getCurrentIntensity(zone).gPerKwh();
        
        // Calcule les émissions pour les deux scénarios
        int baselineEmissions = calculateEmissions(kwh, baselineIntensity);
        int actualEmissions = calculateEmissions(kwh, actualIntensity);
        
        // Retourne la différence (minimum 0)
        return Math.max(0, baselineEmissions - actualEmissions);
    }

    /**
     * Estime la consommation électrique d'un job basé sur sa durée
     * @param durationMinutes Durée en minutes
     * @return Estimation en kWh
     */
    public BigDecimal estimateKwh(long durationMinutes) {
        // Heuristique simple : 0.1 kWh par heure de calcul
        return BigDecimal.valueOf(durationMinutes)
            .divide(BigDecimal.valueOf(60), 3, RoundingMode.HALF_UP)
            .multiply(BigDecimal.valueOf(0.1));
    }
}
