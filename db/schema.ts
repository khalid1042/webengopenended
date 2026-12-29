import { sql } from "drizzle-orm";
import {
  check,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Allowed values. The CHECK constraints below enforce the same lists
// inside the database, so bad values cannot be saved even by mistake.
export const CATEGORIES = [
  "Electronics",
  "Books",
  "Documents",
  "Clothing",
  "Keys",
  "Other",
] as const;

export const STATUSES = ["lost", "found"] as const;

// One table: `items` (one row = one lost or found item posted on the board).
export const items = pgTable(
  "items",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    status: text("status").notNull(), // "lost" or "found"
    location: text("location").notNull(),
    contact: text("contact").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    // Constraint 1: category must be one of the six known categories.
    check(
      "items_category_check",
      sql`${table.category} in ('Electronics', 'Books', 'Documents', 'Clothing', 'Keys', 'Other')`,
    ),
    // Constraint 2: status must be exactly "lost" or "found".
    check(
      "items_status_check",
      sql`${table.status} in ('lost', 'found')`,
    ),
  ],
);

// TypeScript type for one row, generated from the table definition.
export type Item = typeof items.$inferSelect;
