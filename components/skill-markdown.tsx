import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"

export function fileAnchor(path: string) {
  return `file-${path.split("/").map(encodeURIComponent).join("-")}`
}

export function SkillMarkdown({ children, files }: { children: string; files: string[] }) {
  return <div className="prose">
    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} skipHtml components={{
      h1: ({ children }) => <h3>{children}</h3>,
      h2: ({ children }) => <h3>{children}</h3>,
      h3: ({ children }) => <h4>{children}</h4>,
      pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
      table: ({ children }) => <div className="table-scroll" tabIndex={0} role="region" aria-label="Documentation table"><table>{children}</table></div>,
      a: ({ href, children }) => {
        const path = href?.replace(/^\.\//, "")
        return <a href={path && files.includes(path) ? `#${fileAnchor(path)}` : href}>{children}</a>
      },
    }}>{children}</Markdown>
  </div>
}
