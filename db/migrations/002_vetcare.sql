-- Migración 002 · Esquema clínico veterinario VetCare (historia H10.2)
-- Incluye las 8 tablas del modelo entidad-relación (PRD sección 8)
-- con relación N:M entre consultations y diagnoses mediante consultation_diagnoses.

-- 1. Propietarios / Tutores
CREATE TABLE owners (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  document_id text NOT NULL UNIQUE CHECK (char_length(trim(document_id)) BETWEEN 5 AND 30),
  phone text NOT NULL CHECK (char_length(trim(phone)) BETWEEN 7 AND 30),
  email text NOT NULL CHECK (position('@' IN email) > 1),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Mascotas / Pacientes (Entidad principal)
CREATE TABLE pets (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  owner_id integer NOT NULL REFERENCES owners(id) ON DELETE RESTRICT,
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 80),
  species text NOT NULL CHECK (species IN ('perro', 'gato', 'ave', 'roedor', 'otro')),
  breed text NOT NULL DEFAULT 'Mestizo' CHECK (char_length(trim(breed)) BETWEEN 1 AND 80),
  sex text NOT NULL CHECK (sex IN ('M', 'H')),
  birth_date date CHECK (birth_date IS NULL OR birth_date <= CURRENT_DATE),
  weight_kg numeric(6, 2) NOT NULL CHECK (weight_kg > 0 AND weight_kg <= 1500),
  allergies text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Consultas clínicas
CREATE TABLE consultations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pet_id integer NOT NULL REFERENCES pets(id) ON DELETE RESTRICT,
  consultation_date timestamptz NOT NULL DEFAULT now(),
  reason text NOT NULL CHECK (char_length(trim(reason)) BETWEEN 3 AND 300),
  current_weight_kg numeric(6, 2) CHECK (current_weight_kg IS NULL OR (current_weight_kg > 0 AND current_weight_kg <= 1500)),
  notes text
);

-- 4. Catálogo de diagnósticos clínicos
CREATE TABLE diagnoses (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code text NOT NULL UNIQUE CHECK (char_length(trim(code)) BETWEEN 2 AND 20),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 150),
  category text NOT NULL CHECK (char_length(trim(category)) BETWEEN 2 AND 80),
  description text
);

-- 5. Tabla puente N:M entre consultas y diagnósticos
CREATE TABLE consultation_diagnoses (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  consultation_id integer NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
  diagnosis_id integer NOT NULL REFERENCES diagnoses(id) ON DELETE RESTRICT,
  is_primary boolean NOT NULL DEFAULT false,
  clinical_notes text,
  UNIQUE (consultation_id, diagnosis_id)
);

-- 6. Tratamientos y prescripciones médicas
CREATE TABLE treatments (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  consultation_id integer NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
  medication text NOT NULL CHECK (char_length(trim(medication)) BETWEEN 2 AND 150),
  dosage text NOT NULL CHECK (char_length(trim(dosage)) BETWEEN 1 AND 100),
  frequency text NOT NULL CHECK (char_length(trim(frequency)) BETWEEN 2 AND 100),
  duration_days integer NOT NULL CHECK (duration_days > 0 AND duration_days <= 365)
);

-- 7. Esquema de vacunación
CREATE TABLE vaccinations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pet_id integer NOT NULL REFERENCES pets(id) ON DELETE RESTRICT,
  vaccine_name text NOT NULL CHECK (char_length(trim(vaccine_name)) BETWEEN 2 AND 120),
  applied_date date NOT NULL,
  next_booster_date date CHECK (next_booster_date IS NULL OR next_booster_date >= applied_date),
  batch_number text NOT NULL CHECK (char_length(trim(batch_number)) BETWEEN 2 AND 60)
);

-- 8. Agenda de citas y controles
CREATE TABLE appointments (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pet_id integer NOT NULL REFERENCES pets(id) ON DELETE RESTRICT,
  scheduled_at timestamptz NOT NULL,
  reason text NOT NULL CHECK (char_length(trim(reason)) BETWEEN 3 AND 300),
  status text NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'completada', 'cancelada'))
);

-- Índices para consultas frecuentes y líneas de tiempo clínicas (PRD sección 7 y 9)
CREATE INDEX idx_pets_owner_id ON pets(owner_id);
CREATE INDEX idx_consultations_pet_date ON consultations(pet_id, consultation_date DESC);
CREATE INDEX idx_consultation_diagnoses_consultation ON consultation_diagnoses(consultation_id);
CREATE INDEX idx_consultation_diagnoses_diagnosis ON consultation_diagnoses(diagnosis_id);
CREATE INDEX idx_treatments_consultation_id ON treatments(consultation_id);
CREATE INDEX idx_vaccinations_pet_booster ON vaccinations(pet_id, next_booster_date);
CREATE INDEX idx_appointments_pet_scheduled ON appointments(pet_id, scheduled_at);