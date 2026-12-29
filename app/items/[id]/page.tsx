import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db/client";
import { items } from "@/db/schema";
import { CATEGORY_ICONS, categoryClass } from "@/lib/category-icons";
import ContactToggle from "./ContactToggle";

export const dynamic = "force-dynamic";

// Detail page: dynamic route /items/[id] (Lab 7 pattern).
// An invalid id (not a positive whole number) or an id with no matching
// row shows the 404 page through notFound().
export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const rows = await db
    .select()
    .from(items)
    .where(eq(items.id, Number(id)))
    .limit(1);
  const item = rows[0];

  if (!item) {
    notFound();
  }

  return (
    <>
      <Link className="back-link" href="/">
        ← Back to the board
      </Link>
      <article className="detail">
        <div className="detail-top">
          <span
            className={`cat-icon ${categoryClass(item.category)}`}
            aria-hidden="true"
          >
            {CATEGORY_ICONS[item.category] ?? "🎒"}
          </span>
          <div>
            <span className={`badge badge-${item.status}`}>
              {item.status}
            </span>
            <h1>{item.title}</h1>
            <p className="detail-category">{item.category}</p>
          </div>
        </div>

        <p className="detail-desc">{item.description}</p>

        <dl className="meta-grid">
          <div className="meta-box">
            <dt>📍 Location</dt>
            <dd>{item.location}</dd>
          </div>
          <div className="meta-box">
            <dt>🗓️ Posted</dt>
            <dd>{item.createdAt.toLocaleString("en-GB")}</dd>
          </div>
          <div className="meta-box">
            <dt>🏷️ Category</dt>
            <dd>{item.category}</dd>
          </div>
          <div className="meta-box">
            <dt>Status</dt>
            <dd>{item.status === "lost" ? "🔎 Lost" : "✅ Found"}</dd>
          </div>
        </dl>

        <div className="contact-row">
          <span className="contact-label">Contact the poster:</span>
          <ContactToggle contact={item.contact} />
        </div>
      </article>
    </>
  );
}
