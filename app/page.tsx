import { desc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db/client";
import { items } from "@/db/schema";

// Always read fresh rows from the database (never a cached page).
export const dynamic = "force-dynamic";

// List page (Server Component): shows every item as a card, newest first.
export default async function HomePage() {
  const rows = await db
    .select()
    .from(items)
    .orderBy(desc(items.createdAt), desc(items.id));

  return (
    <>
      <h1>Lost &amp; Found board</h1>
      <p className="lead">
        Lost something on campus, or found something that is not yours? Post
        it here so it can get back to its owner.
      </p>
      <p>
        <Link className="button" href="/items/new">
          Add an item
        </Link>
      </p>

      {rows.length === 0 ? (
        <p>No items yet. Be the first to add one.</p>
      ) : (
        <div className="card-grid">
          {rows.map((item) => (
            <article className="card" key={item.id}>
              <span className={`badge badge-${item.status}`}>
                {item.status}
              </span>
              <h2>
                <Link href={`/items/${item.id}`}>{item.title}</Link>
              </h2>
              <p className="meta">Category: {item.category}</p>
              <p className="meta">Location: {item.location}</p>
              <p className="meta">
                Posted: {item.createdAt.toLocaleDateString("en-GB")}
              </p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
