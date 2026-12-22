"use client"

import Link from "next/link"
import { ArrowUpRight, Pause, Play } from "lucide-react"
import { useEffect, useId, useState, useSyncExternalStore, type CSSProperties } from "react"
import { PublicationCover } from "@/components/publication-cover"

type DeckPublication = {
  slug: string
  name: string
  category: string
  version: string
  index: number
  summary: string
}

const issueDuration = 6000
const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function subscribeToPlaybackEnvironment(notify: () => void) {
  const preference = window.matchMedia(reducedMotionQuery)
  preference.addEventListener("change", notify)
  document.addEventListener("visibilitychange", notify)
  return () => {
    preference.removeEventListener("change", notify)
    document.removeEventListener("visibilitychange", notify)
  }
}

function canRotate() {
  return !document.hidden && !window.matchMedia(reducedMotionQuery).matches
}

export function CoverDeck({ publications }: { publications: DeckPublication[] }) {
  const stage = useId()
  const [active, setActive] = useState(publications[0]?.slug)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [reading, setReading] = useState(false)
  const available = useSyncExternalStore(subscribeToPlaybackEnvironment, canRotate, () => false)
  const selectedIndex = Math.max(0, publications.findIndex(({ slug }) => slug === active))
  const selected = publications[selectedIndex]
  const next = publications[(selectedIndex + 1) % publications.length]
  const rotating = publications.length > 1 && available && !paused && !hovered && !reading

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => setActive(next.slug), issueDuration)
    return () => window.clearTimeout(timer)
  }, [rotating, next, selected])

  if (!selected) return null

  return <figure className="cover-deck" data-publication={selected.slug} data-rotating={rotating}
    style={{ "--issue-duration": `${issueDuration}ms` } as CSSProperties}
    onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true) }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={(event) => setReading(!event.target.closest(".deck-playback"))}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setReading(false) }}>
    <div className="cover-deck-picker" role="group" aria-label="Select a publication">
      <div className="deck-picker-header">
        <p className="eyebrow">Featured issues</p>
        {publications.length > 1 && <button className="deck-playback" type="button"
          aria-label={paused ? "Play featured issues" : "Pause featured issues"}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>}
      </div>
      {publications.map((item) => <button className="deck-issue" type="button" key={item.slug}
        aria-pressed={item.slug === selected.slug} aria-controls={stage} onClick={() => {
          setActive(item.slug)
          setPaused(true)
        }}>
        <span className="deck-reference" aria-hidden="true">{String(item.index).padStart(2, "0")}</span><span>{item.name}</span>
      </button>)}
    </div>
    <div className="cover-deck-stage" id={stage}>
      <svg viewBox="0 0 580 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="deck-contours">
        <path d="M-47 305C66 299 50 80 169 52s192 27 257-13 99-83 178-77M-40 329C85 321 74 104 185 75s177 29 253-10 89-78 164-83M-33 354C107 343 92 127 200 99s166 29 247-12 90-69 158-80M-26 378C128 366 115 150 218 123s155 31 238-13 89-59 158-76M-19 400C150 389 135 174 234 146s140 29 229-12 74-49 151-72" />
      </svg>
      <span className="deck-folio" aria-hidden="true">{String(selected.index).padStart(2, "0")}</span>
      <div className="deck-book" key={selected.slug}>
        <PublicationCover {...selected} />
        <Link className="deck-target" href={`/skills/${selected.slug}`} aria-label={`Open ${selected.name}, publication ${selected.index}`} />
      </div>
    </div>
    <figcaption className="cover-deck-caption">
      <span className="eyebrow deck-category">{selected.category} <span aria-hidden="true">/</span> v{selected.version}</span>
      <h2>{selected.name}</h2>
      <p>{selected.summary}</p>
      <Link href={`/skills/${selected.slug}`}>Read publication<span className="sr-only">: {selected.name}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
    </figcaption>
  </figure>
}
