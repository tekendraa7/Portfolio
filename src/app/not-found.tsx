import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container page">
      <header className="page-header">
        <h1>This page doesn&apos;t exist</h1>
        <p>The link may be old or mistyped. Everything on the site is reachable from the home page.</p>
      </header>
      <div className="hero__actions">
        <Link href="/" className="btn btn--primary">
          Go to the home page
        </Link>
        <Link href="/blog" className="btn btn--glass">
          Read the blog
        </Link>
      </div>
    </div>
  );
}
