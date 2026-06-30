import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url:    process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY
});

const VECTOR_SIZE = 1536;  // Dimensiones de text-embedding-ada-002 / Claude embeddings
const DISTANCE    = "Cosine";

async function crearColecciones() {
    // Colección 1: perfiles de profesionales
    await client.createCollection("perfiles_profesionales", {
        vectors: {
            size:     VECTOR_SIZE,
            distance: DISTANCE
        }
    });
    console.log("Coleccion perfiles_profesionales creada");

    // Colección 2: síntomas de referencia
    await client.createCollection("sintomas_referencia", {
        vectors: {
            size:     VECTOR_SIZE,
            distance: DISTANCE
        }
    });
    console.log("Coleccion sintomas_referencia creada");

    // Verificar
    const colecciones = await client.getCollections();
    console.log("Colecciones activas:", colecciones.collections.map(c => c.name));
}

crearColecciones().catch(console.error);