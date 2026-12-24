import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { StructuredData } from "@/components/structured-data"
import { getSkills } from "@/lib/skills.mjs"
import { pageMetadata } from "@/lib/page-metadata"
import { siteUrl } from "@/lib/site"
import { skillTopicPath, skillTopics } from "@/lib/skill-topics"
import { DocumentMasthead } from "../../../docs/masthead"
import "../../../docs/docs.css"
import "./topic.css"

type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return skillTopics.map(({ slug }) => ({ topic: slug }))
}

export async function generateMetadata({ params }: Props) {
  const { topic: topicSlug } = await params
  const topic = skillTopics.find(({ slug }) => slug === topicSlug)
  if (!topic) notFound()
  return pageMetadata({ path: skillTopicPath(topic.slug), title: topic.title, description: topic.description })
}

export default async function SkillTopicPage({ params }: Props) {
  const { topic: topicSlug } = await params
  const topic = skillTopics.find(({ slug }) => slug === topicSlug)
  if (!topic) notFound()
  const skills = new Map(getSkills().map((skill) => [skill.slug, skill]))
  const choices = topic.choices.flatMap((choice) => {
    const skill = skills.get(choice.slug)
    return skill ? [{ ...choice, skill }] : []
  })
  const url = siteUrl(skillTopicPath(topic.slug))

  return <div className="wrap docs-layout">
    <StructuredData value={{
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Skills", item: siteUrl("/skills") },
        { "@type": "ListItem", position: 2, name: topic.label, item: url },
      ],
    }} />
    <StructuredData value={{
      "@type": "CollectionPage",
      name: topic.title,
      description: topic.description,
      url,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: choices.map(({ skill }, index) => ({
          "@type": "ListItem", position: index + 1, name: skill.name, url: siteUrl(`/skills/${skill.slug}`),
        })),
      },
    }} />
    <DocumentMasthead marker={<Link href="/skills"><ArrowLeft size={15} aria-hidden="true" /> All skills</Link>}
      title={topic.title} description={topic.description} />
    <div className="topic-body">
      <section aria-labelledby="choose-skill">
        <h2 id="choose-skill">Choose by task</h2>
        <ul className="topic-choices">
          {choices.map(({ skill, task, note }) => <li key={skill.slug}>
            <h3>{task}</h3>
            <p>{note}</p>
            <Link href={`/skills/${skill.slug}`} className="text-link">Explore {skill.name} <ArrowRight size={15} aria-hidden="true" /></Link>
          </li>)}
        </ul>
      </section>
      <aside className="topic-brief" aria-labelledby="prepare-brief">
        <h2 id="prepare-brief">Prepare your brief</h2>
        <p>{topic.brief}</p>
        <Link href="/docs/getting-started" className="text-link">Getting started <ArrowRight size={15} aria-hidden="true" /></Link>
      </aside>
    </div>
  </div>
}
