"use client"

import { useRef } from "react"
import { Menu } from "lucide-react"

export function MobileNav({ children }: Readonly<{ children: React.ReactNode }>) {
  const menu = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)

  function close() {
    if (menu.current) menu.current.open = false
  }

  return <details className="mobile-nav" ref={menu} onKeyDown={(event) => {
    if (event.key === "Escape" && menu.current?.open) {
      close()
      trigger.current?.focus()
    }
  }}>
    <summary aria-label="Menu" ref={trigger}><Menu size={22} aria-hidden="true" /></summary>
    <nav aria-label="Mobile" onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) close()
    }}>{children}</nav>
  </details>
}
