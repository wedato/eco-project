package com.example.carbonaware.service.decision;

import com.example.carbonaware.service.intensity.CarbonIntensity;
import com.example.carbonaware.service.intensity.IntensityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.ZonedDateTime;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DecisionService {

    private final IntensityService intensityService;

    public JobDecision makeDecision(DecisionRequest request) {
        CarbonIntensity current = intensityService.getCurrentIntensity(request.zone());
        
        // Si l'intensité est sous le seuil, on exécute immédiatement
        if (current.gPerKwh() <= request.thresholdGPerKwh()) {
            return new JobDecision(
                JobDecisionType.RUN,
                0,
                current.gPerKwh()
            );
        }
        
        // Sinon, on cherche une meilleure fenêtre dans les prochaines heures
        List<CarbonIntensity> forecast = intensityService.getForecast(request.zone(), 6);
        
        // Trouve la meilleure fenêtre sous le seuil dans la limite de délai
        ZonedDateTime maxDelay = ZonedDateTime.now().plusMinutes(request.maxDelayMinutes());
        
        CarbonIntensity bestWindow = forecast.stream()
            .filter(f -> f.timestampUtc().isBefore(maxDelay))
            .filter(f -> f.gPerKwh() <= request.thresholdGPerKwh())
            .min(Comparator.comparingInt(CarbonIntensity::gPerKwh))
            .orElse(null);
            
        if (bestWindow != null) {
            long delayMinutes = java.time.Duration.between(
                ZonedDateTime.now(),
                bestWindow.timestampUtc()
            ).toMinutes();
            
            return new JobDecision(
                JobDecisionType.AWAIT,
                delayMinutes,
                bestWindow.gPerKwh()
            );
        }
        
        // Si pas de fenêtre favorable trouvée et mode light autorisé
        if (request.modeLightAllowed()) {
            return new JobDecision(
                JobDecisionType.LIGHT,
                0,
                current.gPerKwh()
            );
        }
        
        // Sinon, on exécute maintenant malgré l'intensité défavorable
        return new JobDecision(
            JobDecisionType.RUN,
            0,
            current.gPerKwh()
        );
    }
}

record DecisionRequest(
    String zone,
    int thresholdGPerKwh,
    int maxDelayMinutes,
    boolean modeLightAllowed
) {}

record JobDecision(
    JobDecisionType type,
    long scheduledInMinutes,
    int predictedGPerKwh
) {}

enum JobDecisionType {
    RUN,
    AWAIT,
    LIGHT
}
