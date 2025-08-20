import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { BudgetStatus } from '../models/job.model';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getBudget(repo: string, pr: number): Observable<BudgetStatus> {
    return this.http.get<BudgetStatus>(`${this.apiUrl}/budgets/${repo}/${pr}`);
  }

  setBudget(repo: string, pr: number, budgetCo2G: number): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/budgets/${repo}/${pr}`,
      budgetCo2G
    );
  }
}
