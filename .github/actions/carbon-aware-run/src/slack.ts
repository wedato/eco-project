import axios from 'axios';
import { DecisionResponse } from './types';

export async function sendSlackNotification(
  webhookUrl: string,
  decision: DecisionResponse,
  repo: string
): Promise<void> {
  const color = getColorForDecision(decision.decision);
  const message = getMessageForDecision(decision, repo);

  await axios.post(webhookUrl, {
    attachments: [
      {
        color,
        blocks: [
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: message
            }
          }
        ]
      }
    ]
  });
}

function getColorForDecision(decision: string): string {
  switch (decision) {
    case 'run': return '#36a64f';  // vert
    case 'await': return '#f2c744'; // jaune
    case 'light': return '#ff9800'; // orange
    default: return '#e5e5e5';      // gris
  }
}

function getMessageForDecision(decision: DecisionResponse, repo: string): string {
  const base = `*Carbon-Aware CI* - ${repo}\n`;
  
  switch (decision.decision) {
    case 'run':
      return `${base}🚀 Exécution immédiate\nIntensité carbone: ${decision.predictedGPerKwh} gCO₂/kWh`;
    
    case 'await':
      return `${base}⏳ Exécution reportée de ${decision.scheduledInMinutes} minutes\nIntensité carbone prévue: ${decision.predictedGPerKwh} gCO₂/kWh`;
    
    case 'light':
      return `${base}🪶 Mode light activé\nIntensité carbone: ${decision.predictedGPerKwh} gCO₂/kWh`;
    
    default:
      return `${base}❓ Décision inconnue`;
  }
}
