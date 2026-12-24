import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, FileCode2 } from "lucide-react"
import { getSkill, getSkills } from "@/lib/skills.mjs"
import { PublicationCover } from "@/components/publication-cover"
import { comparePublications, publicationNumber } from "@/lib/publications"
import { CopyButton } from "@/components/copy-button"
import { fileAnchor, SkillMarkdown } from "@/components/skill-markdown"
import { SkillDemo } from "@/components/skill-demo"
import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/page-metadata"
import { creator, siteUrl } from "@/lib/site"
import { skillTopicPath, skillTopics } from "@/lib/skill-topics"
import "./detail.css"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getSkills().map(({ slug }) => ({ slug }))
}

export const dynamicParams = false

const skillSearchCopy: Record<string, { topic: string; description: string }> = {
  inkframe: {
    topic: "Video to Motion Comic Workflow",
    description: "Turn supplied footage into a drawn motion comic. Download Inkframe’s workflow for matching shots, camera movement, acting, and lettering.",
  },
  pulsecut: {
    topic: "Music Driven Animation Workflow",
    description: "Plan and render a story reel around supplied music or timed lyrics. Explore a synthetic timing example and download the Pulsecut workflow.",
  },
  shipbrief: {
    topic: "Product Specification and Handoff",
    description: "Turn a product idea into a coding agent handoff with a runnable prototype, explicit UI states, and test fixtures. Download the Shipbrief skill.",
  },
  rewind: {
    topic: "AI Agent Replay and Debugging",
    description: "Replay recorded AI agent runs offline and locate the first divergence. Explore checkpoint examples and download Rewind’s debugging workflow.",
  },
  writeguard: {
    topic: "AI Tool Approval and Recovery",
    description: "Design approval flows for AI tools that write to external systems. Download Writeguard’s workflow for reviewer decisions, retries, and durable receipts.",
  },
  nightpress: {
    topic: "Technical PDF and Diagram Design",
    description: "Turn technical notes into an engineering playbook or PDF carousel. Download Nightpress for diagram design, editorial layout, and mobile readability.",
  },
  framebind: {
    topic: "Portrait Composition Workflow",
    description: "Compose portraits from supplied references. Download Framebind’s photographic workflow for lighting, perspective, identity, and print framing.",
  },
  launchrail: {
    topic: "Software Release Workflow",
    description: "Take an existing app from prototype to a tested release. Download Launchrail’s workflow for checking key journeys and preparing a deployment.",
  },
  stillform: {
    topic: "Frontend Design and UI Refinement",
    description: "Refine an existing frontend around its primary task. Download Stillform’s workflow for responsive layouts, accessible interactions, and visual review.",
  },
}

export async function generateMetadata({ params }: Props) {
  const skill = getSkill((await params).slug)
  if (!skill) return {}
  const copy = skillSearchCopy[skill.slug]
  const topic = copy?.topic ?? `${skill.category} Agent Skill`
  return pageMetadata({
    path: `/skills/${skill.slug}`,
    title: `${skill.name} — ${topic}`,
    description: copy?.description ?? skill.description,
    article: true,
    publishedTime: skill.releaseDate ?? undefined,
  })
}

function Facts({ title, values }: { title: string; values: string[] }) {
  if (!values.length) return null
  return <div><h3>{title}</h3><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></div>
}

export default async function SkillPage({ params }: Props) {
  const skill = getSkill((await params).slug)
  if (!skill) notFound()
  const topic = skillTopics.find(({ choices }) => choices.some(({ slug }) => slug === skill.slug))
  const topicPath = topic ? skillTopicPath(topic.slug) : undefined
  const paths = skill.files.map(({ path }) => path)
  const raw = skill.files.find(({ path }) => path === "SKILL.md")?.content ?? skill.markdown
  const archive = skill.downloadUrl?.split("/").pop()
  const related = (skill.related.length ? skill.related.map(getSkill) : getSkills().filter((other) => other.category === skill.category && other.slug !== skill.slug)).filter((other) => other !== undefined)
  const starter = skill.starterPrompt
  const publications = [...getSkills()].sort(comparePublications)
  const issue = publicationNumber(skill.slug, publications.findIndex(({ slug }) => slug === skill.slug) + 1)
  const publicPublications = publications.filter(({ downloadUrl }) => downloadUrl)
  const position = publicPublications.findIndex(({ slug }) => slug === skill.slug)
  const previous = position > 0 ? publicPublications[position - 1] : undefined
  const next = position >= 0 ? publicPublications[position + 1] : undefined
  const extraPreview = skill.preview && !skill.examples.some(({ path }) => path === skill.preview?.path)
    ? skill.files.find(({ path }) => path === skill.preview?.path)
    : undefined
  return <div className="wrap skill-page">
    <StructuredData value={{
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Skills", item: siteUrl("/skills") },
        ...(topic && topicPath ? [{ "@type": "ListItem", position: 2, name: topic.label, item: siteUrl(topicPath) }] : []),
        { "@type": "ListItem", position: topic ? 3 : 2, name: skill.name, item: siteUrl(`/skills/${skill.slug}`) },
      ],
    }} />
    <StructuredData value={{
      "@type": "CreativeWork",
      name: skill.name,
      description: skill.description,
      version: skill.version,
      genre: skill.category,
      url: siteUrl(`/skills/${skill.slug}`),
      datePublished: skill.releaseDate ?? undefined,
      inLanguage: "en",
      creator,
    }} />
    <div className="detail-running-head">
      <nav className="detail-crumb" aria-label="Breadcrumb">
        <Link href="/skills"><ArrowLeft size={15} aria-hidden="true" /> All skills</Link>
        {topic && topicPath && <><span aria-hidden="true">/</span><Link href={topicPath}>{topic.label}</Link></>}
        <span aria-hidden="true">/</span><span aria-current="page">{skill.name}</span>
      </nav>
      <span className="detail-issue">Publication {String(issue).padStart(2, "0")}</span>
    </div>
    <header className="detail-hero">
      <div className="detail-masthead">
        <p className="detail-edition"><span>{skill.category}</span><span>v{skill.version}</span></p>
        <h1>{skill.name}</h1>
        <p className="detail-description">{skill.intro ?? skill.description}</p>
        <p className="maturity"><span>{skill.status}</span>{skill.status === "candidate" && " Awaiting documented output-quality evaluation."}</p>
        <div className="actions">
          {skill.downloadUrl && <a download href={skill.downloadUrl} className="button button-primary"><Download size={17} aria-hidden="true" /> Download skill</a>}
          {starter && <CopyButton text={starter} label="Copy starter prompt" />}
          <a className="text-link detail-source" href={skill.sourceUrl}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="detail-exhibit" aria-hidden="true">
        <div className="detail-art"><PublicationCover {...skill} index={issue} /></div>
      </div>
    </header>
    <div className="detail-layout">
      <nav className="detail-nav" aria-label="On this page">
        <a href="#install">Installation</a>
        <a href="#workflow">Usage and workflow</a>
        {(skill.examples.length > 0 || extraPreview) && <a href="#examples">Examples</a>}
        <a href="#files">File explorer</a>
        {related.length > 0 && <a href="#related">Related skills</a>}
      </nav>
      <div className="detail-content">
        <section id="install" className="detail-section">
          <h2>Install and start</h2>
          <p>Extract the downloaded folder. Give your agent the complete <code>{skill.slug}/</code> directory and your task inputs. Keep supporting files alongside <code>SKILL.md</code>.</p>
          {archive && <div className="command-line"><pre tabIndex={0}><code>{`unzip ${archive}`}</code></pre><CopyButton text={`unzip ${archive}`} label="Copy command" /></div>}
          <Link className="text-link" href="/docs/installing">Installation guide <ArrowRight size={16} aria-hidden="true" /></Link>
          {starter && <div className="starter"><p className="eyebrow">Starter prompt</p><p>{starter}</p></div>}
        </section>
        <section id="workflow" className="detail-section">
          <h2>Usage and workflow</h2>
          {skill.intro && <p>{skill.description}</p>}
          <div className="skill-facts">
            <Facts title="Required inputs" values={skill.inputs} />
            <Facts title="Expected outputs" values={skill.outputs} />
            <Facts title="Prerequisites" values={skill.requirements} />
            <Facts title="Limitations" values={skill.limitations} />
          </div>
          <details className="detail-disclosure" open>
            <summary>Read SKILL.md <ArrowDown size={16} aria-hidden="true" /></summary>
            <div className="disclosed">
              <CopyButton text={raw} label="Copy skill instructions" />
              <SkillMarkdown files={paths}>{skill.markdown}</SkillMarkdown>
            </div>
          </details>
        </section>
        {(skill.examples.length > 0 || extraPreview) && <section id="examples" className="detail-section">
          <h2>Examples</h2>
          <SkillDemo slug={skill.slug} files={skill.files} />
          {skill.examples.map((example, index) => <details key={example.path} className="detail-disclosure" open={index === 0}>
            <summary><span>{skill.preview?.path === example.path ? skill.preview.label : example.path}</span> <ArrowDown size={16} aria-hidden="true" /></summary>
            <div className="disclosed"><SkillMarkdown files={paths}>{example.content}</SkillMarkdown></div>
          </details>)}
          {extraPreview?.content && <details className="detail-disclosure">
            <summary><span>{skill.preview?.label}</span> <ArrowDown size={16} aria-hidden="true" /></summary>
            <div className="disclosed">
              {extraPreview.path.endsWith(".md") ? <SkillMarkdown files={paths}>{extraPreview.content}</SkillMarkdown>
                : <pre className="source-content" tabIndex={0}><code>{extraPreview.content}</code></pre>}
            </div>
          </details>}
        </section>}
        {!skill.examples.length && !extraPreview && <SkillDemo slug={skill.slug} files={skill.files} />}
        <section id="files" className="detail-section">
          <h2>File explorer</h2>
          <p>Inspect the instructions, supporting references, and helpers included with this skill.</p>
          <div className="file-list">
            {skill.files.map(({ path, content, bytes }) => <details className="file-row" id={fileAnchor(path)} key={path}>
              <summary><FileCode2 size={16} aria-hidden="true" /><span>{path}</span><span className="file-size">{bytes.toLocaleString("en-US")} B</span></summary>
              {content !== null ? <pre className="source-content" tabIndex={0}><code>{content}</code></pre>
                : <p className="file-binary">Open this asset from the downloaded skill.</p>}
            </details>)}
          </div>
        </section>
        {related.length > 0 && <section className="detail-section" id="related"><h2>Related skills</h2>
          <ul className="related-list">
            {related.map((other) => <li key={other.slug}>
              <Link href={`/skills/${other.slug}`}>
                <span><strong>{other.name}</strong><small>{other.intro ?? other.description}</small></span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>)}
          </ul>
        </section>}
      </div>
    </div>
    {(previous || next) && <nav className="detail-neighbors" aria-label="Neighboring publications">
      {previous && <Link href={`/skills/${previous.slug}`} className="detail-neighbor">
        <span><ArrowLeft size={15} aria-hidden="true" /> Previous publication</span>
        <strong>{previous.name}</strong>
      </Link>}
      {next && <Link href={`/skills/${next.slug}`} className="detail-neighbor detail-neighbor-next">
        <span>Next publication <ArrowRight size={15} aria-hidden="true" /></span>
        <strong>{next.name}</strong>
      </Link>}
    </nav>}
  </div>
}
