"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useId, useState } from "react"
import { PublicationCover } from "@/components/publication-cover"

type DeckPublication = {
  slug: string
  name: string
  category: string
  version: string
  index: number
  summary: string
}

export function CoverDeck({ publications }: { publications: DeckPublication[] }) {
  const stage = useId()
  const [active, setActive] = useState(publications[0]?.slug)
  const selected = publications.find(({ slug }) => slug === active) ?? publications[0]
  if (!selected) return null

  return <figure className="cover-deck" data-publication={selected.slug}>
    <div className="cover-deck-picker" role="group" aria-label="Select a publication">
      <p className="eyebrow">Featured issues</p>
      {publications.map((item) => <button type="button" key={item.slug}
        aria-pressed={item.slug === selected.slug} aria-controls={stage} onClick={() => setActive(item.slug)}>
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
