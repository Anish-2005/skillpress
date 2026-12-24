import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react"
import { Catalog } from "@/components/catalog"
import { toCatalogSkill } from "@/components/catalog-data"
import { CoverDeck } from "@/components/cover-deck"
import { PressAtmosphere } from "@/components/press-atmosphere"
import { StructuredData } from "@/components/structured-data"
import { SkillTopicLinks } from "@/components/skill-topic-links"
import { getSkills } from "@/lib/skills.mjs"
import { collectionDownload, creator, siteUrl } from "@/lib/site"
import { pageMetadata } from "@/lib/page-metadata"
import { comparePublications, publicationNumber } from "@/lib/publications"
import "./press-home.css"

const description = "Download reusable AI agent skills for software engineering, product design, photography, and creative production. Browse workflows, examples, and versioned skill files."

export const metadata = pageMetadata({ path: "/", title: "Download AI Agent Skills", description })

export default function Home() {
  const skills = getSkills().sort(comparePublications)
  const featured = skills.find((skill) => skill.featured) ?? skills[0]
  const publications = skills.slice(0, 4).map(({ slug, name, category, version, intro, description }, index) => ({
    slug, name, category, version, summary: intro ?? description, index: publicationNumber(slug, index + 1),
  }))
  return <>
    <StructuredData value={{
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      url: siteUrl("/"),
      name: "Skillpress",
      description,
      inLanguage: "en",
      creator,
    }} />
    <StructuredData value={{
      "@type": "CollectionPage",
      name: "Skillpress",
      url: siteUrl("/"),
      isPartOf: { "@id": siteUrl("/#website") },
      creator,
      mainEntity: { "@type": "ItemList", itemListElement: skills.map((skill, index) => ({
        "@type": "ListItem", position: index + 1, name: skill.name,
        url: siteUrl(`/skills/${skill.slug}`),
      })) },
    }} />
    <section className="press-hero" aria-labelledby="press-title">
      <PressAtmosphere />
      <div className="wrap press-sheet">
        <div className="archive-opening">
          <div>
            <p className="eyebrow archive-edition"><i /> The workflow archive</p>
            <h1 id="press-title" className="press-masthead">Skillpress</h1>
          </div>
          <div className="press-lede">
            <p>Downloadable AI agent skills for real work.</p>
            <span>Workflow instructions and supporting files for software engineering, design, and creative production. <span className="whitespace-nowrap">Curated by <a className="press-curator" href={creator.url}>{creator.name}</a>.</span></span>
            <div className="actions">
              <a className="button button-primary" href="#collection">Browse collection <ArrowDown size={15} aria-hidden="true" /></a>
              <Link className="press-use" href="/docs/getting-started">How to use <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <CoverDeck publications={publications} />
      </div>
    </section>
    <section className="home-collection" id="collection" aria-labelledby="collection-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="collection-title">Explore the archive</h2>
          {skills.length > 0 && <a className="button button-secondary" href={collectionDownload} download><Download size={17} aria-hidden="true" /> Download collection</a>}
        </div>
        <SkillTopicLinks />
        <Catalog skills={skills.map(toCatalogSkill)} />
      </div>
    </section>
    <section className="wrap home-install" aria-labelledby="install-title">
      <div><p className="eyebrow">Reader’s guide</p><h2 id="install-title">Put a skill to work.</h2>
        <p>Download a skill and extract its folder. Share that folder, the task, and its source material with your agent. Keep the supporting files beside <code>SKILL.md</code>.</p>
        <Link className="text-link" href="/docs/installing">Read the installation guide <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      {featured?.downloadUrl && <div className="terminal">
        <div><span className="orange-dot" /> Extract a downloaded skill</div>
        <pre tabIndex={0}><code>{`unzip ${featured.downloadUrl.split("/").pop()}`}</code></pre>
        <span>Or use your operating system’s archive utility.</span>
      </div>}
    </section>
  </>
}
