export interface CarbonIntensity {
  zone: string;
  timestampUtc: string;
  gPerKwh: number;
  source: string;
}

export interface IntensityForecast {
  timestampUtc: string;
  gPerKwh: number;
}
