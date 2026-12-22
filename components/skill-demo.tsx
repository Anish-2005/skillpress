import { FixturePicker, WorkspaceExample } from "./skill-demo-controls"
import type { Skill } from "@/lib/skills.mjs"
import { PulsecutExample } from "./pulsecut-example"
import "./editorial-demos.css"

export function SkillDemo({ slug, files }: Pick<Skill, "slug" | "files">) {
  const text = (name: string) => files.find(({ path }) => path === name)?.content
  if (slug === "pulsecut") return <PulsecutExample />
  if (slug === "inkframe") {
    const player = text("scripts/player.html")
    const scene = text("scripts/scene.js")
    if (!player || !scene) return null
    const sandboxedPlayer = player
      .replace("<!doctype html>", '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; media-src data:">')
      .replace('<script src="scene.js"></script>', () => `<script>${scene}</script>`)
    return <div className="demo-panel">
      <h3>Bundled player test</h3>
      <p>Scrub the sample ball through 24 drawn frames. This tests playback and frame stepping.</p>
      <iframe loading="lazy" title="Inkframe bundled playback sample" sandbox="allow-scripts" srcDoc={sandboxedPlayer} />
    </div>
  }
  if (slug === "rewind") {
    const source = text("example.md")?.match(/```json\s+([\s\S]*?)```/)?.[1]
    if (!source) return null
    const trace = JSON.parse(source) as {
      events: { id: string; patch: Record<string, string | null> }[]
      checkpoint: { after: string; state: Record<string, string | null> }
    }
    const baseline = Object.assign({}, ...trace.events.map(({ patch }) => patch))
    return <FixturePicker title="Synthetic checkpoint timeline"
      description="Inspect the recorded state and compare it to the bundled checkpoint snapshot."
      items={[
        ...trace.events.map(({ id, patch }) => ({ label: `Event ${id}`, value: patch })),
        { label: "Full replay", value: baseline },
        { label: `Checkpoint after ${trace.checkpoint.after}`, value: trace.checkpoint.state },
      ]} />
  }
  if (slug === "writeguard") {
    const fixture = text("fixtures.json")
    if (!fixture) return null
    const cases = JSON.parse(fixture) as Array<{ case: string } & Record<string, unknown>>
    return <FixturePicker title="Synthetic review cases"
      description="Choose a bundled fixture to inspect the decision and the expected count of external writes."
      items={cases.map(({ case: label, ...value }) => ({ label, value }))} />
  }
  if (slug === "stillform") return <WorkspaceExample />
  return null
}
