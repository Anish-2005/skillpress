import type { Metadata } from "next"
import Link from "next/link"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ArrowUpRight } from "lucide-react"
import { getSkills } from "@/lib/skills.mjs"
import { toCatalogSkill } from "@/components/catalog-data"
import { SiteSearch } from "@/components/search"
import { PressMark } from "@/components/press-mark"
import { MobileNav } from "@/components/mobile-nav"
import "./globals.css"

const repo = "https://github.com/Anish-2005/skillpress"
const description = "Anish Seth’s collection of reusable AI agent skills for creative production, product design, and engineering."
export const metadata: Metadata = {
  metadataBase: new URL("https://skills.anishseth.in"),
  title: { default: "Skillpress — AI skills, built through practice", template: "%s · Skillpress" },
  description,
  applicationName: "Skillpress",
  authors: [{ name: "Anish Seth", url: "https://anishseth.in" }],
  openGraph: { siteName: "Skillpress", type: "website", description },
  twitter: { card: "summary_large_image", description },
}

function PrimaryLinks() {
  return <>
    <Link href="/skills">Skills</Link>
    <Link href="/docs">Documentation</Link>
    <Link href="/about">About</Link>
    <a href={repo}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
  </>
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const skills = getSkills().map(toCatalogSkill)
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link className="wordmark" href="/" aria-label="Skillpress home"><PressMark />Skillpress<span>.</span></Link>
            <nav className="desktop-nav" aria-label="Main"><PrimaryLinks /></nav>
            <div className="header-actions">
              <SiteSearch skills={skills} />
              <MobileNav><PrimaryLinks /></MobileNav>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <div>
              <Link className="wordmark" href="/" aria-label="Skillpress home"><PressMark />Skillpress<span>.</span></Link>
              <p>Crafted and maintained by <a href="https://anishseth.in">Anish Seth</a>.</p>
            </div>
            <nav aria-label="Footer">
              <Link href="/changelog">Changelog</Link>
              <Link href="/docs/contributing">Contributing</Link>
              <a href={repo}>Source <ArrowUpRight size={13} aria-hidden="true" /></a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  )
}
