-- ============================================================
-- SynapCare - Migración inicial
-- Archivo: migrations/001_initial_schema.sql
-- ============================================================

-- Extensión para generación de UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------
-- TABLA: users
-- Vincula Cognito con el modelo relacional.
-- cognito_sub corresponde al atributo "sub" del JWT.
-- ------------------------------------------------
CREATE TABLE users (
                       id           UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
                       cognito_sub  VARCHAR(128) NOT NULL UNIQUE,
                       email        VARCHAR(255) NOT NULL UNIQUE,
                       rol          VARCHAR(20)  NOT NULL CHECK (rol IN ('paciente', 'profesional')),
                       created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_cognito_sub ON users(cognito_sub);
CREATE INDEX idx_users_email       ON users(email);

-- ------------------------------------------------
-- TABLA: professionals
-- Perfil extendido solo para usuarios con rol = 'profesional'.
-- Se crea automáticamente al completar el registro profesional.
-- ------------------------------------------------
CREATE TABLE professionals (
                               id           UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
                               user_id      UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                               especialidad VARCHAR(100) NOT NULL,
                               colegiatura  VARCHAR(50)  NOT NULL UNIQUE,
                               verified     BOOLEAN      NOT NULL DEFAULT false,
                               rating       NUMERIC(3,2)          CHECK (rating >= 0 AND rating <= 5),
                               bio          TEXT,
                               created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_professionals_user_id      ON professionals(user_id);
CREATE INDEX idx_professionals_especialidad ON professionals(especialidad);
CREATE INDEX idx_professionals_verified     ON professionals(verified);

-- ------------------------------------------------
-- TABLA: availability
-- Slots de disponibilidad declarados por el profesional.
-- La disponibilidad en tiempo real vive en DynamoDB.
-- Esta tabla es el registro permanente de agenda.
-- ------------------------------------------------
CREATE TABLE availability (
                              id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
                              professional_id UUID        NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
                              fecha           DATE        NOT NULL,
                              hora_inicio     TIME        NOT NULL,
                              hora_fin        TIME        NOT NULL,
                              disponible      BOOLEAN     NOT NULL DEFAULT true,
                              created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                              CONSTRAINT chk_horario CHECK (hora_fin > hora_inicio)
);

CREATE INDEX idx_availability_professional         ON availability(professional_id);
CREATE INDEX idx_availability_fecha                ON availability(fecha);
CREATE INDEX idx_availability_professional_fecha   ON availability(professional_id, fecha, disponible);

-- ------------------------------------------------
-- TABLA: consultations
-- Registro de consultas activas y completadas.
-- Duración en minutos, se registra al finalizar la sesión.
-- ------------------------------------------------
CREATE TABLE consultations (
                               id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
                               patient_id      UUID        NOT NULL REFERENCES users(id),
                               professional_id UUID        NOT NULL REFERENCES professionals(id),
                               estado          VARCHAR(30) NOT NULL DEFAULT 'pendiente'
                                   CHECK (estado IN ('pendiente', 'en_curso', 'completada', 'cancelada')),
                               fecha           TIMESTAMPTZ NOT NULL,
                               duracion        INTEGER              CHECK (duracion > 0),
                               notas           TEXT,
                               created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_consultations_patient      ON consultations(patient_id);
CREATE INDEX idx_consultations_professional ON consultations(professional_id);
CREATE INDEX idx_consultations_estado       ON consultations(estado);
CREATE INDEX idx_consultations_fecha        ON consultations(fecha);

-- ------------------------------------------------
-- TABLA: consultation_history
-- Resumen permanente generado post-consulta por el pipeline RAG.
-- Sirve como contexto para consultas futuras del mismo paciente.
-- ------------------------------------------------
CREATE TABLE consultation_history (
                                      id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
                                      consultation_id UUID        NOT NULL REFERENCES consultations(id),
                                      patient_id      UUID        NOT NULL REFERENCES users(id),
                                      professional_id UUID        NOT NULL REFERENCES professionals(id),
                                      resumen         TEXT        NOT NULL,
                                      created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_history_consultation  ON consultation_history(consultation_id);
CREATE INDEX idx_history_patient       ON consultation_history(patient_id);
CREATE INDEX idx_history_professional  ON consultation_history(professional_id);