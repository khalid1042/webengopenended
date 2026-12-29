import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { STATUSES, items } from "@/db/schema";

export const dynamic = "force-dynamic";

// EXTRA FEATURE (choice a): JSON route handler, Lab 8 pattern.
//
//   GET /api/items              -> all items, newest first        (200)
//   GET /api/items?status=lost  -> only lost items                (200)
//   GET /api/items?status=found -> only found items               (200)
//   GET /api/items?id=3         -> the single item with id 3      (200)
//   invalid status or id        -> error JSON                     (400)
//   id with no matching item    -> error JSON                     (404)
//   id and status together      -> error JSON                     (400)
//
// Success shape: { "data": ... }
// Error shape:   { "error": { "code": "...", "message": "..." } }

function errorResponse(status: number, code: string, message: string) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get("id");
  const statusParam = searchParams.get("status");

  // Using both filters at once is ambiguous, so reject it.
  if (idParam !== null && statusParam !== null) {
    return errorResponse(
      400,
      "invalid_query",
      "Use either id or status, not both.",
    );
  }

  // Single item by id.
  if (idParam !== null) {
    if (!/^\d+$/.test(idParam) || Number(idParam) < 1) {
      return errorResponse(
        400,
        "invalid_id",
        "id must be a positive whole number.",
      );
    }
    const rows = await db
      .select()
      .from(items)
      .where(eq(items.id, Number(idParam)))
      .limit(1);
    if (rows.length === 0) {
      return errorResponse(404, "not_found", "No item with that id.");
    }
    return NextResponse.json({ data: rows[0] });
  }

  // Filter by status, if given. Validate before querying.
  if (
    statusParam !== null &&
    !(STATUSES as readonly string[]).includes(statusParam)
  ) {
    return errorResponse(
      400,
      "invalid_status",
      "status must be 'lost' or 'found'.",
    );
  }

  const query = db.select().from(items);
  const rows =
    statusParam === null
      ? await query.orderBy(desc(items.createdAt), desc(items.id))
      : await query
          .where(eq(items.status, statusParam))
          .orderBy(desc(items.createdAt), desc(items.id));

  return NextResponse.json({ data: rows });
}
