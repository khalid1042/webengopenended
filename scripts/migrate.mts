// Applies the generated migrations in ./drizzle to the PGlite database.
// Run with: npm run db:migrate   (stop the dev server first!)
import { migrate } from "drizzle-orm/pglite/migrator";
import { db, pgliteClient } from "../db/client";

await migrate(db, { migrationsFolder: "./drizzle" });
console.log("Migrations applied. Table `items` is ready.");
await pgliteClient.close();
