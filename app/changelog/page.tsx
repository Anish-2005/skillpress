import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { releases } from "./releases";
import { DocumentMasthead } from "../docs/masthead";
import "../docs/docs.css";
import "./changelog.css";

export const metadata = pageMetadata({
  path: "/changelog",
  title: "Skillpress Changelog",
  description: "Track new AI agent skills and updates to the published Skillpress collection.",
});

export default function ChangelogPage() {
  return (
    <div className="wrap docs-layout">
      <DocumentMasthead marker="Publication record" title="Changelog" description="New skills and changes to the collection, drawn from repository history." />
      <ol className="release-history">
        {releases.map((release) => (
          <li key={release.commit}>
            <div className="release-ref">
              <time dateTime={release.date}>
                {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(release.date))}
              </time>
              <a href={`https://github.com/Anish-2005/skillpress/commit/${release.commit}`} aria-label={`View commit ${release.commit} on GitHub`}>
                <code>{release.commit}</code><ArrowUpRight size={13} aria-hidden="true" />
              </a>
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
