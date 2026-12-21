import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "./content";
import "./docs.css";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Choose, install, use, and contribute a Skillpress workflow.",
  alternates: { canonical: "/docs" },
};

export default function DocumentationPage() {
  return (
    <div className="wrap docs-layout">
      <header className="page-intro">
        <p className="eyebrow">Documentation</p>
        <h1>Use a Skillpress workflow</h1>
        <p>From choosing a skill to adding one of your own.</p>
      </header>
      <ul className="docs-links">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/docs/${guide.slug}`}>
              <span><strong>{guide.title}</strong><span>{guide.description}</span></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
