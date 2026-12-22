import type { Metadata } from "next"
import Link from "next/link"
import localFont from "next/font/local"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { getSkills } from "@/lib/skills.mjs"
import { toCatalogSkill } from "@/components/catalog-data"
import { SiteSearch } from "@/components/search"
import { PressMark } from "@/components/press-mark"
import { MobileNav } from "@/components/mobile-nav"
import { PressLinks } from "@/components/press-links"
import { ThemeSwitch } from "@/components/theme-switch"
import "./globals.css"

const archivo = localFont({
  src: "./fonts/archivo-variable-subset.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
})
const instrument = localFont({
  src: "./fonts/instrument-serif-latin.woff2",
  display: "swap",
  weight: "400",
  variable: "--font-instrument",
})

const repo = "https://github.com/Anish-2005/skillpress"
const description = "An independent digital press for reusable AI agent skills, edited by Anish Seth."
const bootTheme = "try{if(localStorage.getItem('skillpress-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}"
export const metadata: Metadata = {
  metadataBase: new URL("https://skills.anishseth.in"),
  title: { default: "Skillpress — An independent digital press", template: "%s · Skillpress" },
  description,
  applicationName: "Skillpress",
  authors: [{ name: "Anish Seth", url: "https://anishseth.in" }],
  openGraph: { siteName: "Skillpress", type: "website", description },
  twitter: { card: "summary_large_image", description },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const skills = getSkills().map(toCatalogSkill)
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${instrument.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: bootTheme }} /></head>
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link className="wordmark" href="/" aria-label="Skillpress home"><PressMark /><span>Skillpress</span></Link>
            <nav className="desktop-nav" aria-label="Main"><PressLinks /></nav>
            <div className="header-actions">
              <SiteSearch skills={skills} />
              <ThemeSwitch />
              <a className="header-git" href={repo}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <MobileNav><PressLinks /><a href={repo}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a></MobileNav>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <div className="footer-margin">
              <div className="footer-identity"><PressMark /><div><p className="footer-name">Skillpress</p><p>Independent workflows by Anish Seth</p></div></div>
              <a className="footer-top" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
            </div>
            <div className="footer-colophon">
              <Link href="/docs/contributing">Contribute a skill <ArrowUpRight size={13} aria-hidden="true" /></Link>
              <nav aria-label="Creator links">
                <a href="https://www.anishseth.in">Engineering <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href="https://photos.anishseth.in">Photography <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href={repo}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href="https://www.linkedin.com/in/anishseth">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
