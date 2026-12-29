import { count, desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db/client";
import { items } from "@/db/schema";
import { CATEGORY_ICONS, categoryClass } from "@/lib/category-icons";

// Always read fresh rows from the database (never a cached page).
export const dynamic = "force-dynamic";

// List page (Server Component): hero with live counts, filter chips,
// then every item as a card, newest first. The optional ?status=
// filter is a parameterised Drizzle query (the value is bound safely,
// never pasted into SQL). An invalid value falls back to "all".
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const filter = status === "lost" || status === "found" ? status : null;

  const rows = filter
    ? await db
        .select()
        .from(items)
        .where(eq(items.status, filter))
        .orderBy(desc(items.createdAt), desc(items.id))
    : await db
        .select()
        .from(items)
        .orderBy(desc(items.createdAt), desc(items.id));

  // Counts for the hero pills: one grouped query for lost + found.
  const counts = await db
    .select({ status: items.status, n: count() })
    .from(items)
    .groupBy(items.status);
  const lostCount = counts.find((c) => c.status === "lost")?.n ?? 0;
  const foundCount = counts.find((c) => c.status === "found")?.n ?? 0;
  const totalCount = lostCount + foundCount;

  const chips = [
    { label: "All items", href: "/", active: filter === null },
    { label: "🔎 Lost", href: "/?status=lost", active: filter === "lost" },
    { label: "✅ Found", href: "/?status=found", active: filter === "found" },
  ];

  return (
    <>
      <section className="hero">
        <p className="hero-eyebrow">Campus noticeboard</p>
        <h1>Lost something? Found something?</h1>
        <p>
          Post it on the board so it can get back to its owner. Every post
          shows where the item was seen and how to contact the poster.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/items/new">
            + Add an item
          </Link>
          <Link className="button button-secondary" href="/api/items">
            View API (JSON)
          </Link>
        </div>
        <div className="stat-row" aria-label="Board statistics">
          <span className="stat-pill">
            <strong>{totalCount}</strong> items on the board
          </span>
          <span className="stat-pill">
            <strong>{lostCount}</strong> lost
          </span>
          <span className="stat-pill">
            <strong>{foundCount}</strong> found
          </span>
        </div>
      </section>

      <div className="board-head">
        <h2>
          {filter === "lost"
            ? "Lost items"
            : filter === "found"
              ? "Found items"
              : "Latest posts"}
        </h2>
        <nav className="filter-chips" aria-label="Filter items by status">
          {chips.map((chip) => (
            <Link
              key={chip.label}
              className={chip.active ? "chip chip-active" : "chip"}
              href={chip.href}
              aria-current={chip.active ? "true" : undefined}
            >
              {chip.label}
            </Link>
          ))}
        </nav>
      </div>

      {rows.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            📭
          </span>
          <p>
            {filter
              ? `No ${filter} items on the board right now.`
              : "No items yet. Be the first to add one."}
          </p>
          <Link className="button" href="/items/new">
            + Add an item
          </Link>
        </div>
      ) : (
        <div className="card-grid">
          {rows.map((item) => (
            <article className="card" key={item.id}>
              <div className="card-top">
                <span
                  className={`cat-icon ${categoryClass(item.category)}`}
                  aria-hidden="true"
                >
                  {CATEGORY_ICONS[item.category] ?? "🎒"}
                </span>
                <span className={`badge badge-${item.status}`}>
                  {item.status}
                </span>
              </div>
              <h3>
                <Link href={`/items/${item.id}`}>{item.title}</Link>
              </h3>
              <p className="card-desc">{item.description}</p>
              <div className="card-meta">
                <p className="meta">📍 {item.location}</p>
                <p className="meta">
                  🗓️ {item.category} · Posted{" "}
                  {item.createdAt.toLocaleDateString("en-GB")}
                </p>
                <Link className="card-link" href={`/items/${item.id}`}>
                  View details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
