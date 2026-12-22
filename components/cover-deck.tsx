"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useRef, useState } from "react"
import { PublicationCover } from "@/components/publication-cover"

type DeckPublication = {
  slug: string
  name: string
  category: string
  version: string
  index: number
}

export function CoverDeck({ publications }: { publications: DeckPublication[] }) {
  const [active, setActive] = useState(publications[0]?.slug)
  const stage = useRef<HTMLDivElement>(null)
  const selected = publications.find(({ slug }) => slug === active) ?? publications[0]
  if (!selected) return null

  return <figure className="cover-deck">
    <div className="cover-deck-stage" ref={stage}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !stage.current) return
        const bounds = stage.current.getBoundingClientRect()
        stage.current.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - .5) * 4}deg`)
        stage.current.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - .5) * -3}deg`)
      }}
      onPointerLeave={() => {
        stage.current?.style.removeProperty("--pointer-x")
        stage.current?.style.removeProperty("--pointer-y")
      }}>
      {publications.map((item, position) => <div key={item.slug}
        className="deck-book" data-position={position + 1} data-selected={selected.slug === item.slug}
        onPointerEnter={() => setActive(item.slug)}>
        <div className="deck-binding"><PublicationCover {...item} /></div>
        <Link className="deck-target" href={`/skills/${item.slug}`} onFocus={() => setActive(item.slug)}
          aria-label={`Open ${item.name}, publication ${item.index}`} />
      </div>)}
    </div>
    <div className="cover-deck-picker" role="group" aria-label="Select a publication">
      {publications.map((item) => <button type="button" key={item.slug}
        aria-pressed={item.slug === selected.slug} onClick={() => setActive(item.slug)}>{item.name}</button>)}
    </div>
    <figcaption className="cover-deck-caption">
      <span><span className="deck-bullet" /> <strong>{selected.name}</strong><span className="deck-category"> / {selected.category} / v{selected.version}</span></span>
      <Link href={`/skills/${selected.slug}`}>Read publication<span className="sr-only">: {selected.name}</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
    </figcaption>
  </figure>
}
