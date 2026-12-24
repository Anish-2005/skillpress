"use client"

import { useRef, useState } from "react"
import { FileCode2 } from "lucide-react"

type FileEntry = { id: string; path: string; bytes: string; hasPreview: boolean }
type Sources = Record<string, string>

export function FileSource({ files, endpoint }: { files: FileEntry[]; endpoint: string }) {
  const [sources, setSources] = useState<Sources | null>(null)
  const [failed, setFailed] = useState(false)
  const [openFiles, setOpenFiles] = useState<Set<string>>(() => new Set())
  const request = useRef<Promise<Sources> | null>(null)

  async function loadSources() {
    if (sources || request.current) return
    setFailed(false)
    request.current = fetch(endpoint).then(async (response) => {
      if (!response.ok) throw new Error("File preview request failed")
      return await response.json() as Sources
    })
    try {
      setSources(await request.current)
    } catch {
      setFailed(true)
    } finally {
      request.current = null
    }
  }

  function toggleFile(path: string, open: boolean, hasPreview: boolean) {
    if (!hasPreview) return
    setOpenFiles((previous) => {
      const next = new Set(previous)
      if (open) next.add(path)
      else next.delete(path)
      return next
    })
    if (open) void loadSources()
  }

  return <div className="file-list">
    {files.map(({ id, path, bytes, hasPreview }) => <details className="file-row" id={id} key={path}
      onToggle={(event) => toggleFile(path, event.currentTarget.open, hasPreview)}>
      <summary><FileCode2 size={16} aria-hidden="true" /><span>{path}</span><span className="file-size">{bytes}</span></summary>
      {!hasPreview ? <p className="file-binary">Open this asset from the downloaded skill.</p> :
        !openFiles.has(path) ? null :
        sources && Object.hasOwn(sources, path) ? <pre className="source-content" tabIndex={0}><code>{sources[path]}</code></pre> :
        failed || sources ? <p className="file-binary">Preview unavailable.{" "}
          {failed && <button type="button" className="text-link" onClick={loadSources}>Retry</button>}
        </p> :
        <p className="file-binary" role="status">Loading file preview…</p>}
    </details>)}
    <noscript><p className="file-binary">Download the skill to read its source files.</p></noscript>
  </div>
}
