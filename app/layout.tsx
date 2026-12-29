import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Lost & Found",
  description:
    "A small board where students post lost and found items on campus.",
};

// Shared layout (Lab 7): every page gets the same header, navigation
// bar and footer. Only {children} changes from page to page.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <header className="site-header">
          <Link className="brand" href="/">
            Campus Lost &amp; Found
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">All items</Link>
            <Link href="/items/new">Add item</Link>
            <Link href="/api/items">API (JSON)</Link>
          </nav>
        </header>
        <main id="main" className="container">
          {children}
        </main>
        <footer className="site-footer">
          <p>
            Web Engineering open-ended lab — Lost and Found board. Post what
            you lost or found so it can get back to its owner.
          </p>
        </footer>
      </body>
    </html>
  );
}
