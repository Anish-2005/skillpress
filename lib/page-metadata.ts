import type { Metadata } from "next"
import { siteName, siteUrl } from "./site"

type PageMetadata = {
  path: string
  title: string
  description: string
  publishedTime?: string
  article?: boolean
}

export function pageMetadata({ path, title, description, article, publishedTime }: PageMetadata): Metadata {
  const url = siteUrl(path)
  const fullTitle = path === "/" ? `${siteName} · ${title}` : `${title} · ${siteName}`
  // The homepage and skill routes have dedicated file-based social images.
  const social = {
    title: fullTitle,
    description,
    ...(path !== "/" && !article
      ? { images: [{ url: siteUrl("/opengraph-image"), width: 1200, height: 630, alt: "Skillpress by Anish Seth" }] }
      : {}),
  }
  const openGraph = { ...social, url, siteName, locale: "en_US" }

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: article
      ? { ...openGraph, type: "article", publishedTime }
      : { ...openGraph, type: "website" },
    twitter: { ...social, card: "summary_large_image" },
  }
}
