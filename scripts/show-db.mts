// Show the database in the terminal: npm run db:show
// Stop the dev server first (Ctrl+C), because only one program
// can open the PGlite database at a time.
import { desc } from "drizzle-orm";
import { db, pgliteClient } from "../db/client";
import { items } from "../db/schema";

// Get all items, newest first (same order as the home page).
const rows = await db.select().from(items).orderBy(desc(items.id));

console.log(`items table: ${rows.length} row(s)`);
console.table(
  rows.map((row) => ({
    id: row.id,
    title: row.title,
    status: row.status,
    category: row.category,
    location: row.location,
    contact: row.contact,
  })),
);

// Close the database so the command finishes and returns to the prompt.
await pgliteClient.close();
