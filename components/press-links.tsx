"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/skills", label: "Collection" },
  { href: "/docs", label: "Documentation" },
  { href: "/about", label: "About" },
  { href: "/changelog", label: "Changelog" },
]

export function PressLinks() {
  const pathname = usePathname()
  return links.map(({ href, label }) => <Link key={href} href={href}
    aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)
}
