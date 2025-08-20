package com.example.carbonaware.service.intensity;

import java.time.ZonedDateTime;
import java.util.List;

public interface IntensityProvider {
    
    /**
     * Récupère l'intensité carbone actuelle pour une zone donnée
     * @param zone Code de la zone (ex: FR)
     * @return Intensité en gCO2/kWh
     */
    CarbonIntensity getCurrentIntensity(String zone);
    
    /**
     * Récupère les prévisions d'intensité carbone pour une zone
     * @param zone Code de la zone (ex: FR)
     * @param hours Nombre d'heures de prévision souhaitées
     * @return Liste des intensités prévues, triées par timestamp
     */
    List<CarbonIntensity> getForecast(String zone, int hours);
}

record CarbonIntensity(
    String zone,
    ZonedDateTime timestampUtc,
    int gPerKwh,
    String source
) {}
