const launchEdition = ["inkframe", "pulsecut", "shipbrief", "rewind", "writeguard", "nightpress", "framebind", "launchrail", "stillform"]

export function publicationNumber(slug: string, fallbackIndex: number) {
  const position = launchEdition.indexOf(slug)
  return position < 0 ? Math.max(fallbackIndex, launchEdition.length + 1) : position + 1
}

export function comparePublications(a: { slug: string }, b: { slug: string }) {
  return publicationNumber(a.slug, Infinity) === publicationNumber(b.slug, Infinity)
    ? a.slug.localeCompare(b.slug)
    : publicationNumber(a.slug, Infinity) - publicationNumber(b.slug, Infinity)
}
