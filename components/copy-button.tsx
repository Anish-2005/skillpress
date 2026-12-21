"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle")
  const field = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (result === "failed") field.current?.select()
    if (result !== "copied") return
    const timeout = window.setTimeout(() => setResult("idle"), 2500)
    return () => window.clearTimeout(timeout)
  }, [result])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setResult("copied")
    } catch {
      setResult("failed")
    }
  }

  return <div className="copy-control">
    <button type="button" className="button button-secondary" onClick={copy}>
      {result === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {result === "copied" ? "Copied" : label}
    </button>
    <span className="sr-only" role="status">{result === "copied" ? `${label.replace(/^Copy /, "")} copied to clipboard.` : ""}</span>
    {result === "failed" && <div className="copy-fallback">
      <label>Copy manually<textarea ref={field} readOnly value={text} rows={4} /></label>
    </div>}
  </div>
}
