import type { Metadata } from "next";
import { ArrowDownToLine } from "lucide-react";
import { Catalog } from "@/components/catalog";
import { toCatalogSkill } from "@/components/catalog-data";
import { getSkills } from "@/lib/skills.mjs";
import { collectionDownload } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skills",
  description: "Browse Skillpress workflows for creative production, design, and software engineering.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  const skills = getSkills().map(toCatalogSkill);
  return (
    <section className="wrap catalog-page" aria-labelledby="catalog-page-title">
      <header className="catalog-page-header">
        <div>
          <p className="eyebrow">The collection</p>
          <h1 id="catalog-page-title">Skills</h1>
          <p>Find a workflow for the job, inspect its files, and download it for your agent.</p>
        </div>
        {skills.some((skill) => skill.downloadUrl) && (
          <a className="button" href={collectionDownload} download>
            <ArrowDownToLine size={16} aria-hidden="true" /> Download collection
          </a>
        )}
      </header>
      <Catalog skills={skills} heading="h2" />
    </section>
  );
}
