import { getSkill } from "@/lib/skills.mjs"

export const dynamic = "force-static"

export function GET() {
  const files = getSkill("inkframe")?.files
  const player = files?.find(({ path }) => path === "scripts/player.html")?.content
  const scene = files?.find(({ path }) => path === "scripts/scene.js")?.content
  if (!player || !scene) return new Response(null, { status: 404 })

  return new Response(player.replace('<script src="scene.js"></script>', () => `<script>${scene}</script>`), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; media-src data:; sandbox allow-scripts; frame-ancestors 'self'",
      "X-Robots-Tag": "noindex",
    },
  })
}
