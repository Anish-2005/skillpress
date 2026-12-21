import type { Metadata } from "next";
import Link from "next/link";
import { releases } from "./releases";
import "../docs/docs.css";
import "./changelog.css";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Collection updates from the Skillpress repository.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <div className="wrap docs-layout">
      <header className="page-intro">
        <p className="eyebrow">Changelog</p>
        <h1>Collection updates</h1>
        <p>New skills and changes to the collection, drawn from repository history.</p>
      </header>
      <ol className="release-history">
        {releases.map((release) => (
          <li key={release.commit}>
            <div className="release-ref">
              <time dateTime={release.date}>
                {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(release.date))}
              </time>
              <code>{release.commit}</code>
            </div>
            <div>
              <h2>{release.title}</h2>
              <p>{release.description}</p>
              <ul>{release.skills.map((slug) => (
                <li key={slug}><Link href={`/skills/${slug}`}>{slug}</Link></li>
              ))}</ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
