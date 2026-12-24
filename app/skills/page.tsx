import Link from "next/link";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { Catalog } from "@/components/catalog";
import { SkillTopicLinks } from "@/components/skill-topic-links";
import { toCatalogSkill } from "@/components/catalog-data";
import { getSkills } from "@/lib/skills.mjs";
import { collectionDownload } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/skills",
  title: "Browse AI Agent Skills",
  description: "Find downloadable AI agent skills for engineering, design, and creative production. Compare workflows, inspect included files, and download individual skills or the collection.",
});

export default function SkillsPage() {
  const skills = getSkills().map(toCatalogSkill);
  return (
    <section className="wrap catalog-page" aria-labelledby="catalog-page-title">
      <header className="catalog-page-header">
        <h1 id="catalog-page-title">Skills</h1>
        <div className="catalog-page-aside">
          <p>Find a workflow by task or discipline. Each skill explains what to give your agent, what it should produce, and how to review the result.</p>
          <div className="actions">
            <Link className="text-link" href="/docs/getting-started">How to use a skill <ArrowRight size={15} aria-hidden="true" /></Link>
            {skills.some((skill) => skill.downloadUrl) && (
              <a className="button button-secondary" href={collectionDownload} download>
                Download collection <ArrowDownToLine size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>
      <SkillTopicLinks />
      <Catalog skills={skills} heading="h2" />
    </section>
  );
}
