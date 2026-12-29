import Link from "next/link";

// Shown when notFound() is called (unknown or invalid item id)
// and for any other unknown URL.
export default function NotFound() {
  return (
    <>
      <h1>404 — Page not found</h1>
      <p className="lead">
        That item does not exist. It may have been removed, or the link is
        wrong.
      </p>
      <p>
        <Link className="button" href="/">
          Back to all items
        </Link>
      </p>
    </>
  );
}
