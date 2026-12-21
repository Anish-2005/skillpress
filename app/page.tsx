import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react"
import { Catalog } from "@/components/catalog"
import { toCatalogSkill } from "@/components/catalog-data"
import { SkillArt } from "@/components/skill-art"
import { StructuredData } from "@/components/structured-data"
import { getSkills } from "@/lib/skills.mjs"
import { collectionDownload } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home() {
  const skills = getSkills()
  const featured = skills.find((skill) => skill.featured) ?? skills[0]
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
    <section className="wrap home-hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="orange-dot" /> The Skillpress collection</p>
        <h1>AI skills, built<br className="hero-break" /> through <em>practice.</em></h1>
        <p className="hero-description">Reusable workflows from real projects. Give your agent a clear method for creative production, design, and engineering.</p>
        <div className="actions">
          <a className="button button-primary" href="#collection">Explore skills <ArrowDown size={16} aria-hidden="true" /></a>
          <Link className="button button-secondary" href="/docs/getting-started">How it works <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      {featured && <Link className="featured" href={`/skills/${featured.slug}`}>
        <div className="featured-top"><span><span className="orange-dot" /> Featured workflow</span><ArrowUpRight size={20} aria-hidden="true" /></div>
        <div className="featured-art"><SkillArt slug={featured.slug} accent={featured.accent} icon={featured.icon} /></div>
        <div className="featured-base"><strong>{featured.name}</strong><span>{featured.category} / v{featured.version}</span></div>
      </Link>}
    </section>
    <section className="home-collection" id="collection" aria-labelledby="collection-title">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">The library</p><h2 id="collection-title">Find a workflow.</h2></div>
          {skills.length > 0 && <a className="button button-secondary" href={collectionDownload} download><Download size={17} aria-hidden="true" /> Download collection</a>}
        </div>
        <Catalog skills={skills.map(toCatalogSkill)} />
      </div>
    </section>
    <section className="wrap home-install" aria-labelledby="install-title">
      <div><p className="eyebrow">Get started</p><h2 id="install-title">From folder to workflow.</h2>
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
