-- Schema PostgreSQL sugerido para PinkHub (Supabase / Neon / PostgreSQL)

-- jobs: vagas normalizadas, gravadas por fetch_jobs.py
CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  company_logo TEXT,
  location TEXT NOT NULL,
  modality TEXT NOT NULL,
  contract_type TEXT NOT NULL,
  area TEXT NOT NULL,
  level TEXT NOT NULL,
  is_women_focused BOOLEAN NOT NULL DEFAULT FALSE,
  women_focus_tag TEXT NOT NULL,
  published_label TEXT NOT NULL,
  published_at DATE NOT NULL,
  salary_range TEXT NOT NULL,
  summary TEXT NOT NULL,
  about_work TEXT NOT NULL,
  responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  requirements_required JSONB NOT NULL DEFAULT '[]'::jsonb,
  requirements_nice_to_have JSONB NOT NULL DEFAULT '[]'::jsonb,
  benefits JSONB NOT NULL DEFAULT '[]'::jsonb,
  company_description TEXT NOT NULL,
  apply_url TEXT NOT NULL,
  source_api TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- saved_jobs: vagas salvas por usuária (ainda não usada pelo site)
CREATE TABLE IF NOT EXISTS saved_jobs (
  user_id UUID NOT NULL,
  job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, job_id)
);
