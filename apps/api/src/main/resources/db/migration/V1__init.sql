-- Table pour stocker les exécutions de jobs
CREATE TABLE job_execution (
    id UUID PRIMARY KEY,
    provider VARCHAR(16) NOT NULL,
    repo VARCHAR(255) NOT NULL,
    workflow VARCHAR(255) NOT NULL,
    job_name VARCHAR(255) NOT NULL,
    pr_number INTEGER,
    commit_sha VARCHAR(64) NOT NULL,
    zone VARCHAR(8) NOT NULL,
    mode VARCHAR(10) NOT NULL CHECK (mode IN ('full', 'light')),
    status VARCHAR(10) NOT NULL CHECK (status IN ('queued', 'running', 'success', 'failed', 'skipped')),
    started_at TIMESTAMP WITH TIME ZONE NOT NULL,
    finished_at TIMESTAMP WITH TIME ZONE,
    estimated_kwh NUMERIC(10,3),
    intensity_g_per_kwh_at_start INTEGER NOT NULL,
    co2_emitted_g INTEGER NOT NULL,
    co2_saved_g INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index pour les requêtes par repo/PR
CREATE INDEX idx_job_execution_repo_pr ON job_execution(repo, pr_number);
CREATE INDEX idx_job_execution_commit ON job_execution(commit_sha);

-- Table pour le cache d'intensité carbone
CREATE TABLE carbon_intensity_cache (
    zone VARCHAR(8) NOT NULL,
    timestamp_utc TIMESTAMP WITH TIME ZONE NOT NULL,
    g_per_kwh INTEGER NOT NULL,
    source VARCHAR(16) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (zone, timestamp_utc)
);

-- Table pour les budgets CO2 par PR
CREATE TABLE pr_budget (
    id UUID PRIMARY KEY,
    repo VARCHAR(255) NOT NULL,
    pr_number INTEGER NOT NULL,
    budget_co2_g INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_pr_budget_repo_pr UNIQUE (repo, pr_number)
);

-- Table pour les paramètres globaux
CREATE TABLE settings (
    key VARCHAR(255) PRIMARY KEY,
    value VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
