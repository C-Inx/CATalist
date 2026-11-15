import "dotenv/config";
import express from "express";
import pg from "pg";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");

app.use(express.json({ limit: "2mb" }));

app.get("/api/state", async (_request, response, next) => {
  try {
    const { rows } = await pool.query("SELECT state FROM catalist_app_state WHERE id = 1");
    response.json({ state: rows[0]?.state ?? null });
  } catch (error) {
    next(error);
  }
});

app.put("/api/state", async (request, response, next) => {
  const { state } = request.body ?? {};
  const collections = ["users", "projects", "rooms", "requests", "schedules", "evaluations"];
  if (!state || typeof state !== "object" || collections.some((key) => !Array.isArray(state[key]))) {
    return response.status(400).json({ error: "State must include users, projects, rooms, requests, schedules, and evaluations arrays." });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO catalist_app_state (id, state, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET state = EXCLUDED.state, updated_at = NOW()
       RETURNING updated_at`,
      [JSON.stringify(state)]
    );
    response.json({ ok: true, updatedAt: rows[0].updated_at });
  } catch (error) {
    next(error);
  }
});

app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(publicDirectory));
  app.get("/{*path}", (_request, response, next) => {
    response.sendFile(path.join(publicDirectory, "index.html"), (error) => {
      if (error) next(error);
    });
  });
}

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: "The database request failed." });
});

async function start() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required. Copy .env.example to .env and set your PostgreSQL connection string.");
  await pool.query(`
    CREATE TABLE IF NOT EXISTS catalist_app_state (
      id SMALLINT PRIMARY KEY CHECK (id = 1),
      state JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  const port = Number(process.env.PORT || 3001);
  const host = process.env.HOST || (process.env.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1");
  app.listen(port, host, () => console.log(`CATaList server listening on ${host}:${port}`));
}

start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});