package com.example.carbonaware.controller;

import com.example.carbonaware.service.intensity.CarbonIntensity;
import com.example.carbonaware.service.intensity.IntensityService;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/intensity")
@RequiredArgsConstructor
@Validated
public class IntensityController {

    private final IntensityService intensityService;

    @GetMapping("/now")
    public CarbonIntensity getCurrentIntensity(
            @RequestParam @NotBlank String zone) {
        return intensityService.getCurrentIntensity(zone);
    }

    @GetMapping("/forecast")
    public List<CarbonIntensity> getForecast(
            @RequestParam @NotBlank String zone,
            @RequestParam @Min(1) @Max(24) int hours) {
        return intensityService.getForecast(zone, hours);
    }
}
