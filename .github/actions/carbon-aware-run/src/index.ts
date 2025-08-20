import * as core from '@actions/core';
import * as github from '@actions/github';
import { CarbonAwareApi } from './api';
import { sendSlackNotification } from './slack';
import { ActionInputs, DecisionResponse, JobReport } from './types';

async function run(): Promise<void> {
  try {
    // Récupère les inputs
    const inputs: ActionInputs = {
      backendUrl: core.getInput('backend_url', { required: true }),
      apiKey: core.getInput('api_key', { required: true }),
      zone: core.getInput('zone') || 'FR',
      thresholdGPerKwh: parseInt(core.getInput('threshold_g_per_kwh') || '200', 10),
      maxDelayMinutes: parseInt(core.getInput('max_delay_minutes') || '60', 10),
      modeLightIfAbove: core.getBooleanInput('mode_light_if_above'),
      estimatedKwh: core.getInput('estimated_kwh') ? parseFloat(core.getInput('estimated_kwh')) : undefined,
      slackWebhook: core.getInput('slack_webhook')
    };

    // Initialise l'API
    const api = new CarbonAwareApi(inputs.backendUrl, inputs.apiKey);

    // Demande la décision
    const startTime = new Date();
    const decision = await api.getDecision({
      zone: inputs.zone,
      thresholdGPerKwh: inputs.thresholdGPerKwh,
      maxDelayMinutes: inputs.maxDelayMinutes,
      modeLightAllowed: inputs.modeLightIfAbove
    });

    // Notifie Slack si configuré
    if (inputs.slackWebhook) {
      await sendSlackNotification(
        inputs.slackWebhook,
        decision,
        github.context.repo.repo
      );
    }

    // Applique la décision
    switch (decision.decision) {
      case 'await':
        core.info(`Attente de ${decision.scheduledInMinutes} minutes pour une meilleure intensité carbone`);
        await sleep(decision.scheduledInMinutes * 60 * 1000);
        break;
      
      case 'light':
        core.info('Mode light activé');
        core.exportVariable('CARBON_MODE', 'light');
        break;
      
      default:
        core.info('Exécution immédiate');
    }

    // Enregistre les outputs
    core.setOutput('decision', decision.decision);
    core.setOutput('scheduled_in_minutes', decision.scheduledInMinutes);
    core.setOutput('predicted_g_per_kwh', decision.predictedGPerKwh);

    // Enregistre le rapport à la fin du job
    const endTime = new Date();
    const report: JobReport = {
      provider: 'GITHUB',
      repo: `${github.context.repo.owner}/${github.context.repo.repo}`,
      workflow: github.context.workflow,
      jobName: github.context.job,
      commitSha: github.context.sha,
      prNumber: github.context.payload.pull_request?.number,
      zone: inputs.zone,
      mode: decision.decision === 'light' ? 'light' : 'full',
      status: 'success',
      startedAt: startTime.toISOString(),
      finishedAt: endTime.toISOString(),
      estimatedKwh: inputs.estimatedKwh,
      intensityAtStart: decision.predictedGPerKwh,
      co2EmittedG: Math.round((inputs.estimatedKwh || 0.1) * decision.predictedGPerKwh),
      co2SavedG: 0 // TODO: Calculer les économies
    };

    await api.reportJob(report);

  } catch (error) {
    if (error instanceof Error) {
      core.setFailed(error.message);
    } else {
      core.setFailed('Une erreur inconnue est survenue');
    }
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

run();
