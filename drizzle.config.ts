import { defineConfig } from "drizzle-kit";

// Tells drizzle-kit where the schema is and where to write migrations.
// `npm run db:generate` reads db/schema.ts and generates SQL in ./drizzle.
export default defineConfig({
  dialect: "postgresql",
  driver: "pglite",
  schema: "./db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: "./data/pgdata",
  },
});
