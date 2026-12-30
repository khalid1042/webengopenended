# Campus Lost & Found

Web Engineering — Open Ended Lab: a small data-driven Next.js app.

**Chosen need: A. A Lost and Found board for the campus.**
Students post an item they lost or found (title, description, category,
location, contact). Everyone can browse the board, newest first, open an
item to see its details, and reveal the contact only by clicking a button.

**Chosen extra feature: (a) a JSON route handler** — `GET /api/items` with
a filter and proper status codes (200, 400, 404). See "API" below.

Student name: ____________________  Roll number: ____________________

> Note: Next.js has no separate `.html` files. Each page is a `.tsx` file
> (TypeScript + JSX) in the `app/` folder, and Next.js turns it into HTML
> on the server. The folder name is the URL: `app/page.tsx` is `/`,
> `app/items/new/page.tsx` is `/items/new`, and
> `app/items/[id]/page.tsx` is `/items/1`, `/items/2`, and so on.

## How to run (one stage at a time)

You need Node.js installed. Open a terminal inside this project folder
(the folder that contains `package.json`), then run these in order:

```bash
npm install        # 1. download the packages (first time only)
npm run db:migrate # 2. create the database table from the migration
npm run db:seed    # 3. add 6 sample items
npm run dev        # 4. start the website
```

Then open <http://localhost:3000> in your browser.

Important: only one program can open the PGlite database at a time.
**Stop the dev server (Ctrl+C) before running `db:migrate` or `db:seed`
again**, otherwise you will get a database lock error.

To see the database rows in the terminal (stop the dev server first):

```bash
npm run db:show    # prints the items table, newest first
```

Or open Drizzle Studio, a visual database viewer, then open the
address it prints (`https://local.drizzle.studio`):

```bash
npx drizzle-kit studio
```

Production check (must pass before submitting):

```bash
npm run build      # builds the app; must finish without errors
npm start          # runs the built app at http://localhost:3000
```

No environment variables or accounts are needed. The database files are
created locally in `data/pgdata/` (excluded from the submitted zip; the
migrate + seed steps above recreate them).

## Live demo on Vercel (optional, demo only)

The lab submission is the **ZIP + report**, run locally as above; Vercel
is not required. A live demo link also exists so the board can be viewed
in a browser without installing anything. Vercel has no permanent folder
for the PGlite data files, so on Vercel only (`VERCEL=1`) the app uses an
in-memory database: `db/client.ts` opens PGlite in memory and
`instrumentation.ts` creates the same table and inserts the same 6 sample
rows when a server instance starts. **Data added on the live site is not
permanent** — it can reset when the instance restarts. Local behaviour is
unchanged: file database in `data/pgdata/`, generated migration, and
`npm run db:seed`.

## Pages

| URL | What it does | File |
| --- | --- | --- |
| `/` | List page: hero with live counts, All/Lost/Found filter chips (`?status=`), all items as cards, newest first, Lost/Found badge | `app/page.tsx` |
| `/items/[id]` | Detail page: all fields; unknown/invalid id shows 404 | `app/items/[id]/page.tsx` |
| `/items/new` | Add page: form handled by a Server Action with server validation | `app/items/new/page.tsx` + `app/items/new/actions.ts` |
| `/api/items` | Extra feature: JSON API (see below) | `app/api/items/route.ts` |

Every page shares `app/layout.tsx` (skip link, header, navigation bar,
footer). Pages are Server Components by default; the only Client
Component is the small "Show contact" button
(`app/items/[id]/ContactToggle.tsx`, `"use client"` + `useState`), so
contact details stay hidden until a visitor clicks.

## Database

Drizzle ORM + PGlite (Postgres running inside the app, no server to
install). One table, `items`, defined in `db/schema.ts`:

| Column | Type | Why |
| --- | --- | --- |
| `id` | serial, primary key | Unique number for each post; used in `/items/[id]` |
| `title` | text, NOT NULL | Short name of the item, e.g. "Grey hoodie" |
| `description` | text, NOT NULL | Details that help identify the item |
| `category` | text, NOT NULL, CHECK | One of Electronics, Books, Documents, Clothing, Keys, Other |
| `status` | text, NOT NULL, CHECK | Exactly `lost` or `found` |
| `location` | text, NOT NULL | Where it was lost or found |
| `contact` | text, NOT NULL | Email / phone / office to reach the poster |
| `created_at` | timestamp, default now, NOT NULL | Lets the list show newest first |

**Constraints and why:** every column is `NOT NULL` so a post can never be
missing its title, location or contact. Two `CHECK` constraints
(`items_category_check`, `items_status_check`) make the database itself
reject any category or status outside the allowed lists — so even if the
form validation had a bug, bad values still cannot be saved. This is
defence in depth: validate in the Server Action *and* constrain in the
database.

The table is created by a **generated** migration
(`drizzle/0000_init.sql`, produced by `npm run db:generate` from the
schema — never hand-written) and applied by `npm run db:migrate`.
`npm run db:seed` inserts 6 sample rows (mix of lost/found) and is safe
to re-run: if rows already exist it prints a message and changes nothing.

## Add form validation (server-side)

`app/items/new/actions.ts` is a Server Action (`"use server"`). It trims
every field and checks: title 3–80 characters, description 10–500,
category in the allowed list, status `lost`/`found`, location 2–80,
contact 5–80. If anything is empty or invalid, **nothing is saved** and
the user returns to `/items/new?error=<code>`, where the form shows a
clear error message. On success the row is inserted, the list page is
revalidated (`revalidatePath("/")`), and the user is redirected to the
new item's detail page `/items/<new id>`.

## API (extra feature a)

`GET /api/items` — JSON route handler with validated query parameters.
Success shape `{ "data": ... }`; error shape
`{ "error": { "code": "...", "message": "..." } }` (no stack traces).

```bash
curl http://localhost:3000/api/items                 # 200, all items, newest first
curl "http://localhost:3000/api/items?status=lost"   # 200, only lost items
curl "http://localhost:3000/api/items?status=found"  # 200, only found items
curl "http://localhost:3000/api/items?id=1"          # 200, single item
curl "http://localhost:3000/api/items?status=wrong"  # 400 invalid_status
curl "http://localhost:3000/api/items?id=abc"        # 400 invalid_id
curl "http://localhost:3000/api/items?id=999"        # 404 not_found
curl "http://localhost:3000/api/items?id=1&status=lost" # 400, use one filter
```

## Requirement → file map (for the viva)

1. **Next.js App Router + TypeScript, shared layout + nav** —
   `app/layout.tsx`, `app/globals.css` (simple CSS, no UI library).
2. **Drizzle + PGlite, one table, 4+ columns, constraint, generated
   migration, seed with 5+ rows** — `db/schema.ts`, `db/client.ts`,
   `drizzle.config.ts`, `drizzle/0000_init.sql`, `scripts/seed.mts`
   (6 rows), `scripts/migrate.mts`.
3. **List page, newest first** — `app/page.tsx`
   (`orderBy(desc(items.createdAt))`).
4. **Detail page, dynamic route, 404 via `notFound()`** —
   `app/items/[id]/page.tsx`, `app/not-found.tsx`.
5. **Add page, Server Action, server validation, redirect to detail** —
   `app/items/new/page.tsx`, `app/items/new/actions.ts`.
6. **Extra (a) JSON route handler with filter + 200/400/404** —
   `app/api/items/route.ts`.

`db/client.ts` uses the Lab 10 build-safe singleton pattern: during
`npm run build` it uses an in-memory database so the build never locks
the real data folder, and in development the client is stored on
`globalThis` so hot reload does not reopen the database.

## Manual test checklist

- [ ] `/` shows 6 seeded cards, newest (earbuds case) first, badges correct.
- [ ] Click a card → detail page shows all fields; contact hidden until
      "Show contact" is clicked.
- [ ] `/items/999` and `/items/abc` show the 404 page.
- [ ] `/items/new` with an empty/short title → error message, nothing saved
      (check the list count is unchanged).
- [ ] `/items/new` with valid data → lands on the new detail page, and the
      item appears first on `/`.
- [ ] The `curl` API examples above return 200 / 400 / 404 as marked.
- [ ] `npm run build` passes.

## Report

The short 2–3 page PDF report (design decisions, screenshots, testing,
one problem and its solution, references, AI declaration) is prepared
separately after this project. See `AI-USAGE.md` for the AI declaration.
