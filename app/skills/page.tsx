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
        <h1 id="catalog-page-title">Skills</h1>
        <div className="catalog-page-aside">
          <p>A collection of reusable workflows for creative and technical work.</p>
          {skills.some((skill) => skill.downloadUrl) && (
            <a className="text-link" href={collectionDownload} download>
              Download collection <ArrowDownToLine size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>
      <Catalog skills={skills} heading="h2" />
    </section>
  );
}
