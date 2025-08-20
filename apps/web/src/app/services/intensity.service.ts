import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { CarbonIntensity, IntensityForecast } from '../models/intensity.model';

@Injectable({
  providedIn: 'root'
})
export class IntensityService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCurrentIntensity(zone: string): Observable<CarbonIntensity> {
    return this.http.get<CarbonIntensity>(`${this.apiUrl}/intensity/now`, {
      params: { zone }
    });
  }

  getForecast(zone: string, hours: number): Observable<IntensityForecast[]> {
    return this.http.get<IntensityForecast[]>(`${this.apiUrl}/intensity/forecast`, {
      params: { zone, hours: hours.toString() }
    });
  }
}
