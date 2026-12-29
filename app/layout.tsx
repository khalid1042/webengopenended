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
          <div className="header-inner">
            <Link className="brand" href="/">
              <span className="logo-mark" aria-hidden="true">
                🔍
              </span>
              <span className="brand-text">
                <span className="brand-name">Campus Lost &amp; Found</span>
                <span className="brand-tagline">
                  Lost it? Found it? Post it here.
                </span>
              </span>
            </Link>
            <nav aria-label="Main navigation">
              <Link className="nav-pill" href="/">
                All items
              </Link>
              <Link className="nav-pill" href="/api/items">
                API (JSON)
              </Link>
              <Link className="button" href="/items/new">
                + Add Item
              </Link>
            </nav>
          </div>
        </header>
        <main id="main" className="container">
          {children}
        </main>
        <footer className="site-footer">
          <p>
            🔍 Campus Lost &amp; Found — Web Engineering open-ended lab.
            Post what you lost or found so it can get back to its owner.
          </p>
        </footer>
      </body>
    </html>
  );
}
