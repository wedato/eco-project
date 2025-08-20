export interface ActionInputs {
  backendUrl: string;
  apiKey: string;
  zone: string;
  thresholdGPerKwh: number;
  maxDelayMinutes: number;
  modeLightIfAbove: boolean;
  estimatedKwh?: number;
  slackWebhook?: string;
}

export interface DecisionRequest {
  zone: string;
  thresholdGPerKwh: number;
  maxDelayMinutes: number;
  modeLightAllowed: boolean;
}

export interface DecisionResponse {
  decision: 'run' | 'await' | 'light';
  scheduledInMinutes: number;
  predictedGPerKwh: number;
}

export interface JobReport {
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
  intensityAtStart: number;
  co2EmittedG: number;
  co2SavedG: number;
}
