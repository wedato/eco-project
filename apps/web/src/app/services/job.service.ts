import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { JobExecution, MetricsSummary } from '../models/job.model';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMetricsSummary(repo: string, pr?: number): Observable<MetricsSummary> {
    const params: any = { repo };
    if (pr) {
      params.pr = pr.toString();
    }
    return this.http.get<MetricsSummary>(`${this.apiUrl}/jobs/metrics/summary`, { params });
  }

  getJobExecutions(repo: string, pr?: number): Observable<JobExecution[]> {
    const params: any = { repo };
    if (pr) {
      params.pr = pr.toString();
    }
    return this.http.get<JobExecution[]>(`${this.apiUrl}/jobs`, { params });
  }
}
