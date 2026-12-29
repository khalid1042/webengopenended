import Link from "next/link";
import { CATEGORIES } from "@/db/schema";
import { createItem } from "./actions";

// Clear message for each error code the Server Action can send back.
const ERROR_MESSAGES: Record<string, string> = {
  title: "Title is required and must be 3 to 80 characters.",
  description: "Description is required and must be 10 to 500 characters.",
  category: "Please choose a valid category.",
  status: "Please choose whether the item is lost or found.",
  location: "Location is required and must be 2 to 80 characters.",
  contact:
    "Contact is required (5 to 80 characters), for example an email or phone number.",
};

// Add page: the form posts to the createItem Server Action.
// The server validates everything; the browser checks are only hints.
export default async function NewItemPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const errorMessage = error ? ERROR_MESSAGES[error] : undefined;

  return (
    <div className="form-wrap">
      <Link className="back-link" href="/">
        ← Back to the board
      </Link>
      <div className="form-card">
      <h1>📋 Add a lost or found item</h1>
      <p className="lead">
        Fill in the details below. After saving, you will go straight to
        your item&apos;s page.
      </p>

      {errorMessage && (
        <p className="alert-error" role="alert">
          {errorMessage} Nothing was saved — please fix it and try again.
        </p>
      )}

      <form className="item-form" action={createItem}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Black umbrella"
          />
          <p className="hint">3 to 80 characters.</p>
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Colour, marks, anything that helps identify it."
          />
          <p className="hint">10 to 500 characters.</p>
        </div>

        <div className="field-row">
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue="">
            <option value="">Choose a category…</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="status">Lost or found?</label>
          <select id="status" name="status" defaultValue="">
            <option value="">Choose one…</option>
            <option value="lost">I lost this item</option>
            <option value="found">I found this item</option>
          </select>
        </div>
        </div>

        <div className="field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Main Library, 2nd floor"
          />
          <p className="hint">Where it was lost or found. 2 to 80 characters.</p>
        </div>

        <div className="field">
          <label htmlFor="contact">Contact</label>
          <input
            id="contact"
            name="contact"
            type="text"
            placeholder="e.g. your email or phone number"
          />
          <p className="hint">
            Shown only when a visitor clicks “Show contact”. 5 to 80
            characters.
          </p>
        </div>

        <div className="form-actions">
          <button className="button" type="submit">
            📌 Post item
          </button>
          <Link href="/">Cancel</Link>
        </div>
      </form>
      </div>
    </div>
  );
}
