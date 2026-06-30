-- ============================================================
-- SynapCare - Datos de prueba (seed data)
-- Archivo: migrations/002_seed_test_data.sql
-- Usa UUIDs fijos para poder referenciarlos también en Qdrant
-- ============================================================

-- ------------------------------------------------
-- USUARIOS — 3 pacientes + 4 profesionales
-- cognito_sub son valores ficticios (formato similar a un sub real)
-- ------------------------------------------------

-- Pacientes
INSERT INTO users (id, cognito_sub, email, rol) VALUES
                                                    ('a1111111-1111-1111-1111-111111111111', 'cognito-sub-paciente-001', 'maria.rojas@gmail.com', 'paciente'),
                                                    ('a2222222-2222-2222-2222-222222222222', 'cognito-sub-paciente-002', 'jose.fernandez@gmail.com', 'paciente'),
                                                    ('a3333333-3333-3333-3333-333333333333', 'cognito-sub-paciente-003', 'lucia.mendoza@gmail.com', 'paciente');

-- Usuarios base para profesionales (professionals.user_id referencia esto)
INSERT INTO users (id, cognito_sub, email, rol) VALUES
                                                    ('b1111111-1111-1111-1111-111111111111', 'cognito-sub-prof-001', 'dra.garcia@synapcare.pe', 'profesional'),
                                                    ('b2222222-2222-2222-2222-222222222222', 'cognito-sub-prof-002', 'dr.lopez@synapcare.pe', 'profesional'),
                                                    ('b3333333-3333-3333-3333-333333333333', 'cognito-sub-prof-003', 'psic.torres@synapcare.pe', 'profesional'),
                                                    ('b4444444-4444-4444-4444-444444444444', 'cognito-sub-prof-004', 'dr.vargas@synapcare.pe', 'profesional');

-- ------------------------------------------------
-- PROFESSIONALS — 4 perfiles con distintos niveles de formación
-- ------------------------------------------------

INSERT INTO professionals (id, user_id, especialidad, colegiatura, verified, rating, bio, nivel_formacion) VALUES
                                                                                                               ('c1111111-1111-1111-1111-111111111111', 'b1111111-1111-1111-1111-111111111111',
                                                                                                                'Medicina General', 'CMP-45123', true, 4.80,
                                                                                                                'Médico general con 8 años de experiencia en atención primaria y telemedicina.', 'colegiado'),

                                                                                                               ('c2222222-2222-2222-2222-222222222222', 'b2222222-2222-2222-2222-222222222222',
                                                                                                                'Psiquiatría', 'CMP-52890', true, 4.65,
                                                                                                                'Psiquiatra especializado en ansiedad y trastornos del estado de ánimo.', 'colegiado'),

                                                                                                               ('c3333333-3333-3333-3333-333333333333', 'b3333333-3333-3333-3333-333333333333',
                                                                                                                'Psicología Clínica', NULL, false, NULL,
                                                                                                                'Bachiller en Psicología, en proceso de titulación. Enfoque en terapia cognitivo-conductual.', 'bachiller'),

                                                                                                               ('c4444444-4444-4444-4444-444444444444', 'b4444444-4444-4444-4444-444444444444',
                                                                                                                'Medicina Interna', 'CMP-38760', true, 4.90,
                                                                                                                'Médico internista con subespecialidad en enfermedades crónicas no transmisibles.', 'colegiado');

-- ------------------------------------------------
-- AVAILABILITY — slots de disponibilidad para los próximos días
-- ------------------------------------------------

INSERT INTO availability (professional_id, fecha, hora_inicio, hora_fin, disponible) VALUES
                                                                                         ('c1111111-1111-1111-1111-111111111111', CURRENT_DATE + 1, '09:00', '09:30', true),
                                                                                         ('c1111111-1111-1111-1111-111111111111', CURRENT_DATE + 1, '09:30', '10:00', true),
                                                                                         ('c1111111-1111-1111-1111-111111111111', CURRENT_DATE + 2, '14:00', '14:30', true),

                                                                                         ('c2222222-2222-2222-2222-222222222222', CURRENT_DATE + 1, '11:00', '11:45', true),
                                                                                         ('c2222222-2222-2222-2222-222222222222', CURRENT_DATE + 3, '16:00', '16:45', true),

                                                                                         ('c3333333-3333-3333-3333-333333333333', CURRENT_DATE + 1, '15:00', '16:00', true),
                                                                                         ('c3333333-3333-3333-3333-333333333333', CURRENT_DATE + 2, '10:00', '11:00', false),

                                                                                         ('c4444444-4444-4444-4444-444444444444', CURRENT_DATE + 2, '08:00', '08:30', true);

-- ------------------------------------------------
-- CONSULTATIONS — algunas consultas en distintos estados
-- Demuestra el N:M entre pacientes y profesionales
-- ------------------------------------------------

INSERT INTO consultations (id, patient_id, professional_id, estado, fecha, duracion, notas) VALUES
                                                                                                ('d1111111-1111-1111-1111-111111111111',
                                                                                                 'a1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111',
                                                                                                 'completada', NOW() - INTERVAL '5 days', 30, 'Consulta de control general, paciente estable.'),

                                                                                                ('d2222222-2222-2222-2222-222222222222',
                                                                                                 'a1111111-1111-1111-1111-111111111111', 'c2222222-2222-2222-2222-222222222222',
                                                                                                 'completada', NOW() - INTERVAL '2 days', 45, 'Primera consulta de evaluación psiquiátrica.'),

                                                                                                ('d3333333-3333-3333-3333-333333333333',
                                                                                                 'a2222222-2222-2222-2222-222222222222', 'c1111111-1111-1111-1111-111111111111',
                                                                                                 'pendiente', NOW() + INTERVAL '1 day', NULL, NULL),

                                                                                                ('d4444444-4444-4444-4444-444444444444',
                                                                                                 'a3333333-3333-3333-3333-333333333333', 'c3333333-3333-3333-3333-333333333333',
                                                                                                 'en_curso', NOW(), NULL, NULL);

-- ------------------------------------------------
-- CONSULTATION_HISTORY — resumen solo de las completadas
-- ------------------------------------------------

INSERT INTO consultation_history (consultation_id, patient_id, professional_id, resumen) VALUES
                                                                                             ('d1111111-1111-1111-1111-111111111111',
                                                                                              'a1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111',
                                                                                              'Paciente refiere buen estado general. Se recomienda control en 3 meses. Sin medicacion nueva.'),

                                                                                             ('d2222222-2222-2222-2222-222222222222',
                                                                                              'a1111111-1111-1111-1111-111111111111', 'c2222222-2222-2222-2222-222222222222',
                                                                                              'Evaluacion inicial por sintomas de ansiedad leve. Se sugiere seguimiento quincenal y tecnicas de respiracion.');