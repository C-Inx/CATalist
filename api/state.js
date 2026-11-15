import pg from "pg";

const { Pool } = pg;
const globalForPostgres = globalThis;

const pool =
  globalForPostgres.catalistPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 1,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });

globalForPostgres.catalistPool = pool;

let schemaReady;

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS catalist_app_state (
          id SMALLINT PRIMARY KEY CHECK (id = 1),
          state JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `)
      .catch((error) => {
        schemaReady = undefined;
        throw error;
      });
  }

  await schemaReady;
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (!process.env.DATABASE_URL) {
    response.status(500).json({ error: "DATABASE_URL is not configured for this deployment." });
    return;
  }

  try {
    await ensureSchema();

    if (request.method === "GET") {
      const { rows } = await pool.query(
        "SELECT state FROM catalist_app_state WHERE id = 1"
      );
      response.status(200).json({ state: rows[0]?.state ?? null });
      return;
    }

    if (request.method === "PUT") {
      const { state } = request.body ?? {};
      const collections = ["users", "projects", "rooms", "requests", "schedules", "evaluations"];

      if (
        !state ||
        typeof state !== "object" ||
        Array.isArray(state) ||
        collections.some((key) => !Array.isArray(state[key]))
      ) {
        response.status(400).json({
          error: "State must include users, projects, rooms, requests, schedules, and evaluations arrays.",
        });
        return;
      }

      const { rows } = await pool.query(
        `INSERT INTO catalist_app_state (id, state, updated_at)
         VALUES (1, $1::jsonb, NOW())
         ON CONFLICT (id)
         DO UPDATE SET state = EXCLUDED.state, updated_at = NOW()
         RETURNING updated_at`,
        [JSON.stringify(state)]
      );
      response.status(200).json({ ok: true, updatedAt: rows[0].updated_at });
      return;
    }

    response.setHeader("Allow", "GET, PUT");
    response.status(405).json({ error: "Method not allowed." });
  } catch (error) {
    console.error("CATaList database API error:", error);
    response.status(500).json({ error: "The database request failed." });
  }
}
