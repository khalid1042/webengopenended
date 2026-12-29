// Seeds 6 sample rows so the board is not empty on first run.
// Run with: npm run db:seed   (stop the dev server first!)
// Safe to re-run: if rows already exist it prints a message and exits.
// The rows themselves live in lib/demo-seed.ts (shared with the
// Vercel-only demo setup in instrumentation.ts).
import { db, pgliteClient } from "../db/client";
import { items } from "../db/schema";
import { demoSeedRows } from "../lib/demo-seed";

const existing = await db.select({ id: items.id }).from(items).limit(1);
if (existing.length > 0) {
  console.log("Database already has items, so nothing was seeded again.");
  await pgliteClient.close();
  process.exit(0);
}

const rows = await db
  .insert(items)
  .values(demoSeedRows())
  .returning({ id: items.id, title: items.title, status: items.status });

console.log(`Seeded ${rows.length} items:`);
console.table(rows);
await pgliteClient.close();
