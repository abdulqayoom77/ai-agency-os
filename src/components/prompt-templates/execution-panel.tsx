"use client"

import { useState } from "react"
import {
  CopyIcon,
  CheckIcon,
  Loader2Icon,
  SparklesIcon,
  DownloadIcon,
  FileTextIcon,
  FileCodeIcon,
  FileTypeIcon,
  BookOpenIcon,
  ChevronDownIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  downloadAsMarkdown,
  downloadAsHtml,
  downloadAsPdf,
  sanitizeFilename,
} from "./export-utils"

export function ExecutionPanel({
  output,
  isStreaming,
  tokensUsed,
  templateName,
  onSaveToKB,
}: {
  output: string
  isStreaming: boolean
  tokensUsed?: number
  templateName?: string
  onSaveToKB?: (title: string, content: string) => Promise<void>
}) {
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success("Copied to clipboard")
  }

  async function handleSaveToKB() {
    if (!onSaveToKB || !templateName) return
    setSaving(true)
    try {
      const title = `${templateName} — ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
      await onSaveToKB(title, output)
      toast.success("Saved to Knowledge Base")
    } catch {
      toast.error("Failed to save to Knowledge Base")
    } finally {
      setSaving(false)
    }
  }

  function handleDownloadMd() {
    const filename = sanitizeFilename(templateName ?? "ai-output")
    downloadAsMarkdown(output, filename)
    toast.success("Downloaded as Markdown")
  }

  function handleDownloadHtml() {
    const filename = sanitizeFilename(templateName ?? "ai-output")
    downloadAsHtml(output, filename)
    toast.success("Downloaded as HTML")
  }

  function handleDownloadPdf() {
    const filename = sanitizeFilename(templateName ?? "ai-output")
    downloadAsPdf(output, filename)
  }

  if (!output && !isStreaming) return null

  return (
    <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 overflow-hidden">
      <div className="flex items-center justify-between border-b border-violet-500/10 px-4 py-2">
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-violet-500" />
          <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
            AI Output
          </span>
          {tokensUsed && (
            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              {tokensUsed} tokens
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={handleCopy}
            disabled={!output}
            title="Copy to clipboard"
          >
            {copied ? (
              <CheckIcon className="size-3.5 text-green-500" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1 text-[10px] font-medium"
                  disabled={!output}
                />
              }
            >
              <DownloadIcon className="size-3.5" />
              Export
              <ChevronDownIcon className="size-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onSaveToKB && (
                <>
                  <DropdownMenuItem onClick={handleSaveToKB} disabled={saving}>
                    {saving ? (
                      <Loader2Icon className="size-4 mr-2 animate-spin" />
                    ) : (
                      <BookOpenIcon className="size-4 mr-2" />
                    )}
                    Save to Knowledge Base
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={handleDownloadMd}>
                <FileTextIcon className="size-4 mr-2" />
                Download as Markdown
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownloadHtml}>
                <FileCodeIcon className="size-4 mr-2" />
                Download as HTML
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownloadPdf}>
                <FileTypeIcon className="size-4 mr-2" />
                Download as PDF
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="p-4">
        {isStreaming && !output ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2Icon className="size-4 animate-spin" />
            Generating response...
          </div>
        ) : (
          <div className="text-sm whitespace-pre-wrap leading-relaxed">
            {output}
            {isStreaming && (
              <span className="inline-block w-2 h-4 bg-violet-500/50 animate-pulse ml-0.5" />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
