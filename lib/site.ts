import { version } from "../package.json"

export const collectionDownload = `/downloads/skillpress-${version}-collection.zip`
export const siteOrigin = "https://skills.anishseth.in"
export const siteName = "Skillpress"
export const creator = { "@type": "Person", name: "Anish Seth", url: "https://anishseth.in" }

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href
}
