"use client"

import { Moon, Sun } from "lucide-react"
import { useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

const themeKey = "skillpress-theme"
const themeChange = "skillpress:theme"

function subscribe(listener: () => void) {
  function syncTheme(event: StorageEvent) {
    if (event.key !== themeKey && event.key !== null) return
    document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light"
    listener()
  }
  window.addEventListener(themeChange, listener)
  window.addEventListener("storage", syncTheme)
  return () => {
    window.removeEventListener(themeChange, listener)
    window.removeEventListener("storage", syncTheme)
  }
}

export function ThemeSwitch() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "dark", () => false)
  function toggle() {
    const root = document.documentElement
    if (root.hasAttribute("data-theme-transition")) return

    const next = dark ? "light" : "dark"
    function applyTheme() {
      root.dataset.theme = next
      try { localStorage.setItem(themeKey, next) } catch { /* Theme remains available for the current page. */ }
      window.dispatchEvent(new Event(themeChange))
    }

    if (typeof document.startViewTransition !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme()
      return
    }

    root.dataset.themeTransition = next
    const transition = document.startViewTransition(() => flushSync(applyTheme))
    void transition.ready.catch(() => {})
    void transition.finished.finally(() => delete root.dataset.themeTransition).catch(() => {})
  }
  return <button className="theme-switch" type="button" aria-label="Dark theme" aria-pressed={dark} title={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={toggle}>
    <Moon className="theme-moon" size={17} aria-hidden="true" />
    <Sun className="theme-sun" size={18} aria-hidden="true" />
  </button>
}
