import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { skillTopicPath, skillTopics } from "@/lib/skill-topics"

export function SkillTopicLinks() {
  return <nav className="skill-topic-links" aria-label="Browse skills by discipline">
    {skillTopics.map(({ slug, label }) => (
      <Link key={slug} href={skillTopicPath(slug)}>
        {label} <ArrowUpRight aria-hidden="true" size={15} />
      </Link>
    ))}
  </nav>
}
