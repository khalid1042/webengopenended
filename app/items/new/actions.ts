"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db/client";
import { CATEGORIES, STATUSES, items } from "@/db/schema";

// Server Action for the Add Item form (Labs 7, 8 and 10 patterns).
// ALL validation happens here on the server. If anything is empty or
// invalid, nothing is saved and the user is sent back to the form with
// ?error=<code>, which the form page turns into a clear message.
export async function createItem(formData: FormData) {
  // Read and trim every field. Missing fields become "".
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const contact = String(formData.get("contact") ?? "").trim();

  // Validate one field at a time; first problem wins.
  if (title.length < 3 || title.length > 80) {
    redirect("/items/new?error=title");
  }
  if (description.length < 10 || description.length > 500) {
    redirect("/items/new?error=description");
  }
  if (!(CATEGORIES as readonly string[]).includes(category)) {
    redirect("/items/new?error=category");
  }
  if (!(STATUSES as readonly string[]).includes(status)) {
    redirect("/items/new?error=status");
  }
  if (location.length < 2 || location.length > 80) {
    redirect("/items/new?error=location");
  }
  if (contact.length < 5 || contact.length > 80) {
    redirect("/items/new?error=contact");
  }

  // Everything is valid: save the row and get its new id back.
  const inserted = await db
    .insert(items)
    .values({ title, description, category, status, location, contact })
    .returning({ id: items.id });

  // Refresh the list page cache, then go to the new item's detail page.
  revalidatePath("/");
  redirect(`/items/${inserted[0].id}`);
}
