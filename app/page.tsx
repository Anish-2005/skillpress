import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react"
import { Catalog } from "@/components/catalog"
import { toCatalogSkill } from "@/components/catalog-data"
import { CoverDeck } from "@/components/cover-deck"
import { StructuredData } from "@/components/structured-data"
import { getSkills } from "@/lib/skills.mjs"
import { collectionDownload } from "@/lib/site"
import { comparePublications, publicationNumber } from "@/lib/publications"
import "./press-home.css"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home() {
  const skills = getSkills().sort(comparePublications)
  const featured = skills.find((skill) => skill.featured) ?? skills[0]
  const publications = skills.slice(0, 4).map(({ slug, name, category, version }, index) => ({
    slug, name, category, version, index: publicationNumber(slug, index + 1),
  }))
  return <>
    <StructuredData value={{
      "@type": "CollectionPage",
      name: "Skillpress",
      url: "https://skills.anishseth.in",
      creator: { "@type": "Person", name: "Anish Seth", url: "https://anishseth.in" },
      mainEntity: { "@type": "ItemList", itemListElement: skills.map((skill, index) => ({
        "@type": "ListItem", position: index + 1, name: skill.name,
        url: `https://skills.anishseth.in/skills/${skill.slug}`,
      })) },
    }} />
    <section className="press-hero" aria-labelledby="press-title">
      <div className="wrap press-sheet">
        <div className="press-docket eyebrow">
          <span><span className="orange-dot" /> Independent digital press</span>
          <span>AI agent skills</span>
        </div>
        <h1 id="press-title" className="press-masthead">
          <span className="sr-only">Skillpress</span>
          <svg aria-hidden="true" viewBox="0 0 1200 151" className="press-masthead-art">
            <text x="0" y="126" textLength="1196" lengthAdjust="spacingAndGlyphs">SKILLPRESS</text>
          </svg>
        </h1>
        <div className="press-spread">
          <div className="press-lede">
            <h2>The things I taught my agents to do.</h2>
            <p>Workflows from my experiments in engineering, design, and creative production. Yours to use.</p>
            <div className="actions">
              <a className="button button-primary" href="#collection">Browse collection <ArrowDown size={15} aria-hidden="true" /></a>
              <Link className="press-use" href="/docs/getting-started">How to use <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
          <CoverDeck publications={publications} />
        </div>
        <div className="press-imprint eyebrow">
          <a href="https://www.anishseth.in">Curated by Anish Seth <ArrowUpRight size={13} aria-hidden="true" /></a>
          <span>{String(skills.length).padStart(2, "0")} publications <span aria-hidden="true">/</span> {String(new Set(skills.map(({ category }) => category)).size).padStart(2, "0")} disciplines</span>
        </div>
      </div>
    </section>
    <section className="home-collection" id="collection" aria-labelledby="collection-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="collection-title">The collection<span>.</span></h2>
          {skills.length > 0 && <a className="button button-secondary" href={collectionDownload} download><Download size={17} aria-hidden="true" /> Download collection</a>}
        </div>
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
