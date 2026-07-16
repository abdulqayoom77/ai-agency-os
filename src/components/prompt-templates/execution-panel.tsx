"use client"

import { useState } from "react"
import { CopyIcon, CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ExecutionPanel({
  output,
  isStreaming,
  tokensUsed,
}: {
  output: string
  isStreaming: boolean
  tokensUsed?: number
}) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
            <span className="text-[10px] text-muted-foreground">
              {tokensUsed} tokens
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0"
          onClick={handleCopy}
          disabled={!output}
        >
          {copied ? (
            <CheckIcon className="size-3.5 text-green-500" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
        </Button>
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
