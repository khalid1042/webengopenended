// VERCEL DEMO ONLY — this file does nothing on your laptop.
//
// Why it exists: the lab version stores PGlite data in ./data/pgdata on
// your own computer (created by `npm run db:migrate` + `npm run db:seed`).
// Vercel has no permanent folder for that, so on Vercel db/client.ts uses
// an in-memory database instead. An empty in-memory database has no table
// and no rows, so when a Vercel server instance starts, this file creates
// the same table (same columns and CHECK constraints as the generated
// migration drizzle/0000_init.sql) and inserts the same 6 sample rows.
//
// Demo limits: the data lives only in that server instance's memory, so
// items added on the live site can disappear when the instance restarts,
// and different instances can show different data. The lab submission is
// still the ZIP + report, run locally as the README describes.
//
// Next.js calls register() once when a server instance starts, before it
// handles requests.
export async function register() {
  // Only in the Node.js runtime (PGlite cannot run on the Edge runtime),
  // only on Vercel, and never during `next build`.
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.VERCEL !== "1") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  // Dynamic imports: keep PGlite out of any non-Node bundle.
  const { db, pgliteClient } = await import("./db/client");
  const { items } = await import("./db/schema");
  const { demoSeedRows } = await import("./lib/demo-seed");

  // Same table as drizzle/0000_init.sql, but IF NOT EXISTS so restarting
  // an instance (or register() running again) is harmless.
  await pgliteClient.exec(`
    CREATE TABLE IF NOT EXISTS "items" (
      "id" serial PRIMARY KEY NOT NULL,
      "title" text NOT NULL,
      "description" text NOT NULL,
      "category" text NOT NULL,
      "status" text NOT NULL,
      "location" text NOT NULL,
      "contact" text NOT NULL,
      "created_at" timestamp DEFAULT now() NOT NULL,
      CONSTRAINT "items_category_check" CHECK ("items"."category" in ('Electronics', 'Books', 'Documents', 'Clothing', 'Keys', 'Other')),
      CONSTRAINT "items_status_check" CHECK ("items"."status" in ('lost', 'found'))
    );
  `);

  // Seed only when empty, so a warm instance keeps items added to it.
  const existing = await db.select({ id: items.id }).from(items).limit(1);
  if (existing.length === 0) {
    await db.insert(items).values(demoSeedRows());
  }
}
