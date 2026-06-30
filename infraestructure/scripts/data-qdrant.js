// scripts/data-qdrant.mjs
// Inserta puntos de prueba en las colecciones de Qdrant Cloud.
// Los IDs coinciden con los UUIDs de professionals.id en RDS,
// para que ambas bases queden vinculadas por el mismo identificador.
//
// IMPORTANTE: los vectores de este script son ALEATORIOS, solo sirven
// para probar que la insercion y busqueda funcionan.

import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY
});

const VECTOR_SIZE = 1536;

// Genera un vector aleatorio normalizado (solo para pruebas)
function vectorAleatorio(size) {
    const v = Array.from({ length: size }, () => Math.random() - 0.5);
    const norma = Math.sqrt(v.reduce((sum, x) => sum + x * x, 0));
    return v.map(x => x / norma);
}

// ------------------------------------------------
// Perfiles profesionales (mismos UUIDs que en RDS)
// ------------------------------------------------
const perfilesProfesionales = [
    {
        id: "c1111111-1111-1111-1111-111111111111",
        payload: {
            especialidad: "Medicina General",
            nivel_formacion: "colegiado",
            bio: "Médico general con 8 años de experiencia en atención primaria y telemedicina."
        }
    },
    {
        id: "c2222222-2222-2222-2222-222222222222",
        payload: {
            especialidad: "Psiquiatría",
            nivel_formacion: "colegiado",
            bio: "Psiquiatra especializado en ansiedad y trastornos del estado de ánimo."
        }
    },
    {
        id: "c3333333-3333-3333-3333-333333333333",
        payload: {
            especialidad: "Psicología Clínica",
            nivel_formacion: "bachiller",
            bio: "Bachiller en Psicología, enfoque en terapia cognitivo-conductual."
        }
    },
    {
        id: "c4444444-4444-4444-4444-444444444444",
        payload: {
            especialidad: "Medicina Interna",
            nivel_formacion: "colegiado",
            bio: "Médico internista con subespecialidad en enfermedades crónicas no transmisibles."
        }
    }
];

// ------------------------------------------------
// Síntomas de referencia (catálogo base para el RAG)
// ------------------------------------------------
const sintomasReferencia = [
    {
        id: "e1111111-1111-1111-1111-111111111111",
        payload: {
            sintoma: "Dolor de cabeza persistente",
            especialidad_sugerida: "Medicina General",
            urgencia: "baja"
        }
    },
    {
        id: "e2222222-2222-2222-2222-222222222222",
        payload: {
            sintoma: "Ansiedad y dificultad para dormir",
            especialidad_sugerida: "Psiquiatría",
            urgencia: "media"
        }
    },
    {
        id: "e3333333-3333-3333-3333-333333333333",
        payload: {
            sintoma: "Tristeza prolongada y falta de motivación",
            especialidad_sugerida: "Psicología Clínica",
            urgencia: "media"
        }
    },
    {
        id: "e4444444-4444-4444-4444-444444444444",
        payload: {
            sintoma: "Fatiga crónica y dolores articulares",
            especialidad_sugerida: "Medicina Interna",
            urgencia: "media"
        }
    },
    {
        id: "e5555555-5555-5555-5555-555555555555",
        payload: {
            sintoma: "Fiebre alta y dificultad para respirar",
            especialidad_sugerida: "Medicina General",
            urgencia: "alta"
        }
    }
];

async function sembrarDatos() {
    console.log("Insertando perfiles profesionales en Qdrant...");
    await client.upsert("perfiles_profesionales", {
        wait: true,
        points: perfilesProfesionales.map(p => ({
            id: p.id,
            vector: vectorAleatorio(VECTOR_SIZE),
            payload: p.payload
        }))
    });
    console.log(`${perfilesProfesionales.length} perfiles profesionales insertados.`);

    console.log("Insertando síntomas de referencia en Qdrant...");
    await client.upsert("sintomas_referencia", {
        wait: true,
        points: sintomasReferencia.map(s => ({
            id: s.id,
            vector: vectorAleatorio(VECTOR_SIZE),
            payload: s.payload
        }))
    });
    console.log(`${sintomasReferencia.length} síntomas de referencia insertados.`);

    // Verificación rápida
    const infoProfesionales = await client.getCollection("perfiles_profesionales");
    const infoSintomas = await client.getCollection("sintomas_referencia");
    console.log("\nVerificación:");
    console.log(`  perfiles_profesionales -> ${infoProfesionales.points_count} puntos`);
    console.log(`  sintomas_referencia    -> ${infoSintomas.points_count} puntos`);
}

sembrarDatos().catch(console.error);