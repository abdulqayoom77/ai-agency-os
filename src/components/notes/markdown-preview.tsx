"use client"

import type { Components } from "react-markdown"
import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"

const markdownComponents: Components = {
  h1: ({ children }) => <h1 className="mb-3 text-xl font-bold text-foreground">{children}</h1>,
  h2: ({ children }) => <h2 className="mb-2 text-lg font-semibold text-foreground">{children}</h2>,
  h3: ({ children }) => <h3 className="mb-2 text-base font-semibold text-foreground">{children}</h3>,
  h4: ({ children }) => <h4 className="mb-1 text-sm font-semibold text-foreground">{children}</h4>,
  p: ({ children }) => <p className="mb-2 text-foreground/80">{children}</p>,
  ul: ({ children }) => <ul className="mb-2 list-disc pl-5 text-foreground/80">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2 list-decimal pl-5 text-foreground/80">{children}</ol>,
  li: ({ children }) => <li className="mb-0.5">{children}</li>,
  code: ({ children, className }) => {
    const isBlock = className?.includes("language-")
    return isBlock ? (
      <code className="mb-2 block overflow-x-auto rounded-md bg-muted/50 p-3 text-xs font-mono text-foreground/80">{children}</code>
    ) : (
      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground/80">{children}</code>
    )
  },
  pre: ({ children }) => <pre className="mb-2 overflow-x-auto">{children}</pre>,
  blockquote: ({ children }) => (
    <blockquote className="mb-2 border-l-3 border-primary/40 pl-3 text-foreground/70 italic">{children}</blockquote>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary/60" target="_blank" rel="noopener noreferrer">{children}</a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  hr: () => <hr className="my-3 border-border" />,
  table: ({ children }) => (
    <div className="mb-2 overflow-x-auto">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border px-2 py-1 text-left font-semibold text-foreground">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border/50 px-2 py-1 text-foreground/80">{children}</td>
  ),
}

function MarkdownPreview({ content }: { content: string }) {
  return (
    <div className="min-h-[300px] rounded-md border border-input bg-background p-4 text-sm leading-relaxed">
      <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {content}
      </Markdown>
    </div>
  )
}

export { MarkdownPreview }
