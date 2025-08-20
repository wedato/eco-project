export interface JobExecution {
  id: string;
  provider: string;
  repo: string;
  workflow: string;
  jobName: string;
  prNumber?: number;
  commitSha: string;
  zone: string;
  mode: 'full' | 'light';
  status: 'queued' | 'running' | 'success' | 'failed' | 'skipped';
  startedAt: string;
  finishedAt?: string;
  estimatedKwh?: number;
  intensityGPerKwhAtStart: number;
  co2EmittedG: number;
  co2SavedG: number;
}

export interface MetricsSummary {
  totalCo2G: number;
  savedCo2G: number;
  runs: number;
  lastUpdated: string;
}

export interface BudgetStatus {
  budgetCo2G: number;
  status: 'OK' | 'WARN' | 'OVER';
  usedCo2G: number;
}
