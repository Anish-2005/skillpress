import Link from "next/link";
import "./docs/docs.css";

export default function NotFound() {
  return (
    <div className="wrap docs-layout">
      <header className="page-intro">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>Browse the current collection or return to the homepage.</p>
      </header>
      <nav className="docs-more" aria-label="Return to Skillpress">
        <Link href="/skills">Browse skills</Link>
        <Link href="/">Home</Link>
      </nav>
    </div>
  );
}
