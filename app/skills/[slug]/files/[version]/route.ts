import { getSkill, getSkills } from "@/lib/skills.mjs"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return getSkills().map(({ slug, version }) => ({ slug, version }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; version: string }> }) {
  const { slug, version } = await params
  const skill = getSkill(slug)
  if (!skill || skill.version !== version) return new Response(null, { status: 404 })

  return Response.json(Object.fromEntries(
    skill.files.flatMap(({ path, content }) => content === null ? [] : [[path, content]]),
  ), { headers: { "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff" } })
}
