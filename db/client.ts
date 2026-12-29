import { mkdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

// PGlite is Postgres running inside this app; its data files live in
// ./data/pgdata. Only ONE program may open that folder at a time, so
// stop the dev server before running migrate or seed.
//
// Build-safe singleton (Lab 10 pattern): during `npm run build` we use a
// throwaway in-memory database so the build never locks the real data
// folder. In development we store the client on globalThis so hot reload
// does not open the database again and again.
//
// Vercel demo only: Vercel sets VERCEL=1 and its filesystem is read-only /
// temporary, so there is no ./data folder to open there. On Vercel we use
// an in-memory database and instrumentation.ts creates the table + sample
// rows when the server instance starts. Data added on Vercel can reset.
// On your laptop nothing changes: the real file database below is used.
const globalStore = globalThis as unknown as { __pglite?: PGlite };

function createClient(): PGlite {
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return new PGlite(); // in-memory, only for the build
  }
  if (process.env.VERCEL === "1") {
    return new PGlite(); // in-memory, Vercel demo only (see above)
  }
  // PGlite creates ./data/pgdata itself, but not its parent folder,
  // so make sure ./data exists first (otherwise: ENOENT mkdir error).
  mkdirSync("./data", { recursive: true });
  return new PGlite("./data/pgdata");
}

export const pgliteClient: PGlite =
  globalStore.__pglite ?? createClient();

// Always cache it: Next.js can load this module more than once
// (once per route), and every copy must share the SAME database client.
globalStore.__pglite = pgliteClient;

// `db` is what pages, the Server Action and the API route query with.
export const db = drizzle(pgliteClient, { schema });
