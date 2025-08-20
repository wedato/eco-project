# Carbon-Aware Orchestrator

Orchestrateur CI/CD intelligent qui optimise l'empreinte carbone de vos pipelines en fonction de l'intensité carbone du réseau électrique.

## 🌱 Fonctionnalités

- Récupération de l'intensité carbone en temps réel et prévisions
- Décalage ou réduction des jobs CI quand le signal carbone est défavorable
- Quantification des kgCO₂ évités par PR/commit
- Dashboard Angular temps réel
- Exécution via Docker Compose

## 🚀 Démarrage rapide

```bash
# Cloner le repo
git clone https://github.com/votre-org/carbon-aware-orchestrator.git
cd carbon-aware-orchestrator

# Copier et configurer les variables d'environnement
cp .env.example .env

# Lancer avec Docker Compose
docker compose up -d

# L'application est disponible sur :
# - Frontend : http://localhost:4200
# - API : http://localhost:8080
```

## 🛠️ Architecture

Le projet est structuré en 3 applications principales :

- `apps/api` : Backend Spring Boot 3.3 (Java 21)
- `apps/web` : Frontend Angular 18 + Tailwind + Material
- `.github/actions/carbon-aware-run` : GitHub Action (Node 20)

## 📝 Documentation API

### Endpoints principaux

```bash
# Vérification santé
curl http://localhost:8080/health

# Intensité carbone actuelle
curl http://localhost:8080/intensity/now?zone=FR

# Prévisions (6 prochaines heures)
curl http://localhost:8080/intensity/forecast?zone=FR&hours=6

# Décision d'exécution
curl -X POST http://localhost:8080/jobs/decision \
  -H "Content-Type: application/json" \
  -H "X-API-Key: votre-clé" \
  -d '{"zone":"FR","thresholdGPerKwh":200,"maxDelayMinutes":60,"modeLightAllowed":true}'

# Rapport d'exécution
curl -X POST http://localhost:8080/jobs/report \
  -H "Content-Type: application/json" \
  -H "X-API-Key: votre-clé" \
  -d '{
    "provider": "GITHUB",
    "repo": "org/repo",
    "workflow": "CI",
    "jobName": "build",
    "commitSha": "abc123",
    "zone": "FR",
    "mode": "full",
    "startedAt": "2024-03-20T10:00:00Z",
    "finishedAt": "2024-03-20T10:15:00Z",
    "estimatedKwh": 0.25,
    "intensityAtStart": 150,
    "co2EmittedG": 37,
    "co2SavedG": 12
  }'

# Métriques par PR
curl http://localhost:8080/metrics/summary?repo=org/repo&pr=123

# Budget CO2 par PR
curl http://localhost:8080/budgets/org/repo/123
```

## 🔧 Configuration

Variables d'environnement principales (voir `.env.example` pour la liste complète) :

```bash
# Base de données
DB_URL=jdbc:postgresql://db:5432/carbon
DB_USER=carbon
DB_PASSWORD=carbon

# Sécurité
API_KEY=votre-clé-api

# Provider d'intensité carbone
INTENSITY_SOURCE=DEMO  # DEMO|RTE|ENTSOE
DEFAULT_ZONE=FR
```

## 🧪 Tests

```bash
# API (Spring Boot)
cd apps/api
./mvnw test

# Frontend (Angular)
cd apps/web
npm test
npm run e2e

# GitHub Action
cd .github/actions/carbon-aware-run
npm test
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Consultez notre guide de contribution pour plus de détails.

## 📄 Licence

MIT
