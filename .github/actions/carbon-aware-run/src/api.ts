import axios from 'axios';
import { DecisionRequest, DecisionResponse, JobReport } from './types';

export class CarbonAwareApi {
  constructor(
    private baseUrl: string,
    private apiKey: string
  ) {}

  private get headers() {
    return {
      'Content-Type': 'application/json',
      'X-API-Key': this.apiKey
    };
  }

  async getDecision(request: DecisionRequest): Promise<DecisionResponse> {
    const response = await axios.post<DecisionResponse>(
      `${this.baseUrl}/jobs/decision`,
      request,
      { headers: this.headers }
    );
    return response.data;
  }

  async reportJob(report: JobReport): Promise<void> {
    await axios.post(
      `${this.baseUrl}/jobs/report`,
      report,
      { headers: this.headers }
    );
  }
}
