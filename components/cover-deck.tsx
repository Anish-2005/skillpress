"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react"
import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from "react"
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
  const caption = useId()
  const deck = useRef<HTMLElement>(null)
  const [active, setActive] = useState(publications[0]?.slug)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [reading, setReading] = useState(false)
  const [inView, setInView] = useState(false)
  const available = useSyncExternalStore(subscribeToPlaybackEnvironment, canRotate, () => false)
  const selectedIndex = Math.max(0, publications.findIndex(({ slug }) => slug === active))
  const selected = publications[selectedIndex]
  const next = publications[(selectedIndex + 1) % publications.length]
  const rotating = publications.length > 1 && available && inView && !paused && !hovered && !reading

  useEffect(() => {
    const element = deck.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => setActive(next.slug), issueDuration)
    return () => window.clearTimeout(timer)
  }, [rotating, next, selected])

  if (!selected) return null

  function selectIssue(index: number) {
    const wrapped = (index + publications.length) % publications.length
    setActive(publications[wrapped].slug)
    setPaused(true)
  }

  return <figure ref={deck} className="cover-deck" data-publication={selected.slug} data-rotating={rotating}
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
      {publications.map((item, index) => <button className="deck-issue" type="button" key={item.slug}
        aria-pressed={item.slug === selected.slug} aria-controls={`${stage} ${caption}`}
        onClick={() => selectIssue(index)}>
        <span className="deck-reference" aria-hidden="true">{String(item.index).padStart(2, "0")}</span><span>{item.name}</span>
      </button>)}
    </div>
    <div className="cover-deck-stage" id={stage}>
      <span className="deck-folio" aria-hidden="true">{String(selected.index).padStart(2, "0")}</span>
      <div className="deck-book" key={selected.slug}>
        <PublicationCover {...selected} eager imageSizes="(max-width: 600px) 26vw, (max-width: 1440px) 15vw, 211px" />
        <Link className="deck-target" href={`/skills/${selected.slug}`} aria-label={`Open ${selected.name}, publication ${selected.index}`} />
      </div>
    </div>
    <figcaption className="cover-deck-caption" id={caption}>
      <div className="deck-story" key={selected.slug}>
        <span className="eyebrow deck-category">{selected.category} <span aria-hidden="true">/</span> v{selected.version}</span>
        <h2>{selected.name}</h2>
        <p>{selected.summary}</p>
        <Link href={`/skills/${selected.slug}`}>Read publication<span className="sr-only">: {selected.name}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      {publications.length > 1 && <div className="deck-navigation" role="group" aria-label="Browse featured issues">
        <button type="button" aria-label="Previous featured issue" aria-controls={caption} onClick={() => selectIssue(selectedIndex - 1)}>
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <span className="deck-position" aria-hidden="true">{selectedIndex + 1} / {publications.length}</span>
        <button type="button" aria-label="Next featured issue" aria-controls={caption} onClick={() => selectIssue(selectedIndex + 1)}>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>}
      <span className="sr-only" aria-live="polite">{paused ? `${selected.name}, ${selectedIndex + 1} of ${publications.length}` : ""}</span>
    </figcaption>
  </figure>
}
