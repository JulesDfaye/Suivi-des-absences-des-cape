CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE IF NOT EXISTS cellules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT UNIQUE NOT NULL, responsable TEXT, zone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS annees_scolaires (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  libelle TEXT UNIQUE NOT NULL, annee_debut INT NOT NULL, annee_fin INT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT false, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS ecoles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT NOT NULL, localite TEXT,
  cellule_id UUID NOT NULL REFERENCES cellules(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (nom, cellule_id)
);
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('ADMIN_IEF','SUPERVISOR')),
  cellule_id UUID REFERENCES cellules(id) ON DELETE SET NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS enseignants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  matricule TEXT UNIQUE, prenom TEXT NOT NULL, nom TEXT NOT NULL,
  ecole_id UUID NOT NULL REFERENCES ecoles(id) ON DELETE RESTRICT,
  cellule_id UUID NOT NULL REFERENCES cellules(id) ON DELETE RESTRICT,
  actif BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (prenom, nom, ecole_id)
);
CREATE TABLE IF NOT EXISTS absences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enseignant_id UUID NOT NULL REFERENCES enseignants(id) ON DELETE CASCADE,
  annee_scolaire_id UUID NOT NULL REFERENCES annees_scolaires(id) ON DELETE RESTRICT,
  date_absence DATE NOT NULL, mois INT NOT NULL CHECK (mois BETWEEN 1 AND 12), annee INT NOT NULL,
  motif TEXT, saisi_par_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  cellule_id UUID NOT NULL REFERENCES cellules(id) ON DELETE RESTRICT,
  ecole_id UUID NOT NULL REFERENCES ecoles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (enseignant_id, annee_scolaire_id, mois, annee)
);
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  action TEXT NOT NULL CHECK (action IN ('CREATE','UPDATE','DELETE','LOGIN','EXPORT')),
  entity TEXT NOT NULL, entity_id UUID, before_data JSONB, after_data JSONB,
  ip_address TEXT, user_agent TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS absences_annee_cellule_idx ON absences(annee_scolaire_id, cellule_id);
CREATE INDEX IF NOT EXISTS absences_enseignant_idx ON absences(enseignant_id);
CREATE INDEX IF NOT EXISTS audit_entity_idx ON audit_logs(entity, entity_id);
CREATE INDEX IF NOT EXISTS audit_user_idx ON audit_logs(user_id, created_at);