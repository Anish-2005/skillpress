import { notFound } from "next/navigation";
import { getSkill } from "@/lib/skills.mjs";
import { makeSocialImage } from "../../social-image";

export const alt = "Skillpress skill profile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();
  return makeSocialImage({
    label: `${skill.category} · v${skill.version}`,
    title: skill.name,
    summary: skill.description.split(". ").slice(0, 1).join(""),
    accent: skill.accent,
  });
}
