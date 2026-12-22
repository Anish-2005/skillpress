import Link from "next/link";
import { DocumentMasthead } from "./docs/masthead";
import "./docs/docs.css";

export default function NotFound() {
  return (
    <div className="wrap docs-layout">
      <DocumentMasthead marker="404" title="Page not found" description="Browse the current collection or return to the homepage." />
      <nav className="docs-more" aria-label="Return to Skillpress">
        <Link href="/skills">Browse skills</Link>
        <Link href="/">Home</Link>
      </nav>
    </div>
  );
}
