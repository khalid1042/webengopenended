import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db/client";
import { items } from "@/db/schema";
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
      <p>
        <Link href="/">← Back to all items</Link>
      </p>
      <article className="detail">
        <span className={`badge badge-${item.status}`}>{item.status}</span>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <dl>
          <dt>Category</dt>
          <dd>{item.category}</dd>
          <dt>Status</dt>
          <dd>{item.status === "lost" ? "Lost" : "Found"}</dd>
          <dt>Location</dt>
          <dd>{item.location}</dd>
          <dt>Posted</dt>
          <dd>{item.createdAt.toLocaleString("en-GB")}</dd>
          <dt>Contact</dt>
          <dd>
            <ContactToggle contact={item.contact} />
          </dd>
        </dl>
      </article>
    </>
  );
}
