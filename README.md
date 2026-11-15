# CATaList

## Run locally

1. Create a PostgreSQL database named `catalist`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string.
3. Run `npm install`, then `npm run dev`.
4. Open the Vite URL shown in the terminal (usually `http://127.0.0.1:5173`).

The API creates `catalist_app_state` automatically. It stores the app's current data model in a PostgreSQL `JSONB` row so the existing workflows can persist without changing their UI.

The frontend uses `GET /api/state` to load the stored state and `PUT /api/state` with a JSON `{ "state": { ... } }` body to save it. The API reads `DATABASE_URL` from `.env` locally, or from the hosting provider's environment variables when deployed.

## Deploy to Render

The production server serves the built frontend and API from one web service.

1. Push this project to a GitHub repository.
2. In Render, create a **Web Service** from that repository.
3. Set the build command to `npm ci && npm run build` and the start command to `npm start`.
4. Add `NODE_ENV=production` and `DATABASE_URL` under the service's environment variables. Use the Neon connection string as the value of `DATABASE_URL`; do not commit it to the repository.
5. Deploy. Render will provide a public URL for the site.

The included sign-in accounts are demo-only. The API currently has no authentication or authorization, and its endpoints allow reading and replacing the app's full data state. Do not expose real or sensitive data publicly until server-side authentication and role checks are implemented.