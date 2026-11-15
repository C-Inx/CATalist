import "dotenv/config";
import express from "express";
import pg from "pg";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
const app = express();
const port = Number(process.env.PORT) || 3001;
const databaseUrl = process.env.DATABASE_URL;
const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to start the CATaList API.");
}

const pool = new Pool({ connectionString: databaseUrl });

app.use(express.json({ limit: "2mb" }));

app.get("/api/state", async (_request, response, next) => {
  try {
    const result = await pool.query(
      "SELECT state FROM catalist_app_state WHERE id = 1"
    );
    response.json({ state: result.rows[0]?.state ?? null });
  } catch (error) {
    next(error);
  }
});

app.put("/api/state", async (request, response, next) => {
  const { state } = request.body ?? {};
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    response.status(400).json({ error: "Request body must include a state object." });
    return;
  }

  try {
    await pool.query(
      `INSERT INTO catalist_app_state (id, state, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id)
       DO UPDATE SET state = EXCLUDED.state, updated_at = EXCLUDED.updated_at`,
      [JSON.stringify(state)]
    );
    response.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

if (process.env.NODE_ENV === "production") {
  const distDirectory = path.join(projectDirectory, "dist");
  app.use(express.static(distDirectory));
  app.get(/.*/, (_request, response, next) => {
    response.sendFile(path.join(distDirectory, "index.html"), (error) => {
      if (error) next(error);
    });
  });
}

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    response.status(400).json({ error: "Request body must be valid JSON." });
    return;
  }
  console.error("CATaList API error:", error);
  response.status(500).json({ error: "CATaList API request failed." });
});

async function start() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS catalist_app_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      state JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  app.listen(port, "0.0.0.0", () => {
    console.log(`CATaList API listening on port ${port}`);
  });
}

start().catch(async (error) => {
  console.error("Could not start CATaList API:", error);
  await pool.end();
  process.exitCode = 1;
});
