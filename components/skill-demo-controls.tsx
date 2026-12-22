"use client"

import { useState } from "react"

type Fixture = { label: string; value: Record<string, unknown> }

export function FixturePicker({ title, description, items }: { title: string; description: string; items: Fixture[] }) {
  const [selected, setSelected] = useState(0)
  const fixture = items[selected]
  if (!fixture) return null
  return <div className="demo-panel editorial-demo">
    <h3>{title}</h3>
    <p>{description}</p>
    <div className="demo-steps" role="group" aria-label="Choose a synthetic fixture">
      {items.map(({ label }, index) => <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span>{String(index + 1).padStart(2, "0")}</span>{label}
      </button>)}
    </div>
    <p className="eyebrow" aria-live="polite">{fixture.label}</p>
    <pre className="source-content" tabIndex={0}><code>{JSON.stringify(fixture.value, null, 2)}</code></pre>
  </div>
}

const rows = [
  { name: "Review navigation", requirement: "Confirm keyboard focus order.", result: "Focus returns to the trigger after closing." },
  { name: "Check the empty view", requirement: "Identify the action that restores results.", result: "The clear-filters action restores the list." },
]

export function WorkspaceExample() {
  const [selected, setSelected] = useState(0)
  return <div className="demo-panel">
    <h3>Interactive task workspace</h3>
    <p>Try the worked example’s separate definition and output controls with synthetic tasks.</p>
    <div className="workspace-demo">
      <div>{rows.map((row, index) => <div className="workspace-row" key={row.name}>
        <details><summary>{row.name}</summary><p>{row.requirement}</p></details>
        <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>View result<span className="sr-only"> for {row.name}</span></button>
      </div>)}</div>
      <div className="workspace-result" aria-live="polite"><p className="eyebrow">Selected task</p><strong>{rows[selected].name}</strong><p>{rows[selected].result}</p></div>
    </div>
  </div>
}
