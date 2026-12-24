import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { guides } from "./content";
import { DocumentMasthead } from "./masthead";
import "./docs.css";

export const metadata = pageMetadata({
  path: "/docs",
  title: "AI Agent Skill Documentation",
  description: "Learn how to choose, install, use, and contribute a downloadable Skillpress workflow.",
});

export default function DocumentationPage() {
  return (
    <div className="wrap docs-layout">
      <DocumentMasthead marker="Field manual" title="Documentation" description="From choosing a skill to adding one of your own." />
      <ol className="docs-links">
        {guides.map((guide, index) => (
          <li key={guide.slug}>
            <Link href={`/docs/${guide.slug}`}>
              <span className="docs-link-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong>{guide.title}</strong>
              <span className="docs-link-summary">{guide.description}</span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
