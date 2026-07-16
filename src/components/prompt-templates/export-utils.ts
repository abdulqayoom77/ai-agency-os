"use client"

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function downloadAsMarkdown(content: string, filename: string) {
  downloadBlob(content, `${filename}.md`, "text/markdown;charset=utf-8")
}

export function downloadAsHtml(content: string, filename: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${filename}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #1a1a1a; }
    h1, h2, h3, h4, h5, h6 { margin-top: 1.5em; margin-bottom: 0.5em; }
    h1 { font-size: 2em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    code { background: #f4f4f4; padding: 0.2em 0.4em; border-radius: 3px; font-size: 0.9em; }
    pre { background: #f4f4f4; padding: 1em; border-radius: 6px; overflow-x: auto; }
    pre code { background: none; padding: 0; }
    blockquote { border-left: 4px solid #ddd; margin: 0; padding: 0 1em; color: #666; }
    a { color: #5046e5; }
    ul, ol { padding-left: 2em; }
    li { margin: 0.25em 0; }
    p { margin: 0.5em 0; }
  </style>
</head>
<body>
${markdownToHtml(content)}
</body>
</html>`
  downloadBlob(html, `${filename}.html`, "text/html;charset=utf-8")
}

export function downloadAsPdf(content: string, filename: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${filename}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #1a1a1a; font-size: 12pt; }
    h1 { font-size: 1.8em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    h2 { font-size: 1.4em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    h3 { font-size: 1.2em; }
    code { background: #f4f4f4; padding: 0.1em 0.3em; border-radius: 2px; font-size: 0.9em; }
    pre { background: #f4f4f4; padding: 0.8em; border-radius: 4px; overflow-x: auto; white-space: pre-wrap; }
    pre code { background: none; padding: 0; }
    blockquote { border-left: 3px solid #ddd; margin: 0; padding: 0 1em; color: #666; }
    a { color: #5046e5; }
    ul, ol { padding-left: 1.5em; }
    p { margin: 0.4em 0; }
  </style>
</head>
<body>
${markdownToHtml(content)}
</body>
</html>`
  const printWindow = window.open("", "_blank")
  if (printWindow) {
    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => printWindow.print(), 300)
  }
}

function markdownToHtml(md: string): string {
  let html = md
    // Headers
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // Bold and italic
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // Code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, "<pre><code>$2</code></pre>")
    // Inline code
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    // Blockquotes
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    // Horizontal rules
    .replace(/^---$/gm, "<hr>")
    // Unordered lists
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    // Paragraphs (double newlines)
    .replace(/\n\n/g, "</p><p>")

  // Wrap in paragraph
  html = "<p>" + html + "</p>"

  // Clean up empty paragraphs and fix list wrapping
  html = html
    .replace(/<p>\s*<(h[1-6]|blockquote|pre|hr|ul|ol)/g, "<$1")
    .replace(/<\/(h[1-6]|blockquote|pre|hr|ul|ol)>\s*<\/p>/g, "</$1>")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/<li>/g, "<ul><li>")
    .replace(/<\/li>(?!\s*<li>)/g, "</li></ul>")
    .replace(/<\/ul>\s*<ul>/g, "")

  return html
}

export function sanitizeFilename(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9\s-_]/g, "")
    .replace(/\s+/g, "-")
    .toLowerCase()
    .slice(0, 100)
}
