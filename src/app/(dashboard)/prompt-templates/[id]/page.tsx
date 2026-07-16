"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeftIcon,
  CopyIcon,
  CheckIcon,
  Loader2Icon,
  SparklesIcon,
  ClockIcon,
  AlertCircleIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { VariablePanel } from "@/components/prompt-templates/variable-panel"
import { ExecutionPanel } from "@/components/prompt-templates/execution-panel"
import {
  getTemplate,
  executePrompt,
} from "@/lib/prompt-templates/actions"

type TemplateDetail = Awaited<ReturnType<typeof getTemplate>>

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export default function TemplateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const [template, setTemplate] = useState<TemplateDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [executing, setExecuting] = useState(false)
  const [output, setOutput] = useState("")
  const [tokensUsed, setTokensUsed] = useState<number | undefined>()
  const [copied, setCopied] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true
    let cancelled = false
    async function load() {
      try {
        const { id } = await params
        const data = await getTemplate(id)
        if (!cancelled) setTemplate(data)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load template")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleExecute(variables: Record<string, string>) {
    if (!template) return
    setExecuting(true)
    setOutput("")
    setTokensUsed(undefined)
    try {
      const result = await executePrompt({
        templateId: template.id,
        variables,
      })
      setOutput(result.output)
      setTokensUsed(result.tokensUsed)
      const { id } = await params
      const data = await getTemplate(id)
      setTemplate(data)
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : "Execution failed"}`)
    } finally {
      setExecuting(false)
    }
  }

  async function handleCopyContent() {
    if (!template) return
    await navigator.clipboard.writeText(template.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <Loader2Icon className="size-6 animate-spin text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">Loading template...</p>
      </div>
    )
  }

  if (error || !template) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="size-12 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertCircleIcon className="size-6 text-destructive" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">Template not found</p>
          {error && <p className="text-xs text-muted-foreground mt-1">{error}</p>}
        </div>
        <Button variant="outline" onClick={() => router.push("/prompt-templates")}>
          <ArrowLeftIcon className="size-4 mr-1.5" />
          Back to Templates
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-4 sm:p-6 border-b border-border/50">
        <Button
          variant="ghost"
          size="sm"
          className="cursor-pointer"
          onClick={() => router.push("/prompt-templates")}
        >
          <ArrowLeftIcon className="size-4 mr-1" />
          Back
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <SparklesIcon className="size-5 text-violet-500" />
            {template.name}
          </h1>
          {template.description && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {template.description}
            </p>
          )}
        </div>
        <Button variant="outline" size="sm" className="cursor-pointer" onClick={handleCopyContent}>
          {copied ? (
            <CheckIcon className="size-3.5 mr-1.5 text-green-500" />
          ) : (
            <CopyIcon className="size-3.5 mr-1.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Template Content</h3>
              <div className="rounded-lg border bg-muted/30 p-4">
                <pre className="text-sm whitespace-pre-wrap font-mono leading-relaxed">
                  {template.content}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Variables</h3>
              <VariablePanel
                variables={template.variables}
                onExecute={handleExecute}
                isExecuting={executing}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Output</h3>
              <ExecutionPanel
                output={output}
                isStreaming={executing}
                tokensUsed={tokensUsed}
              />
            </div>

            {template.executions && template.executions.length > 0 && (
              <div>
                <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <ClockIcon className="size-4" />
                  Recent Executions
                </h3>
                <div className="space-y-2">
                  {template.executions.slice(0, 5).map((exec: { id: string; createdAt: Date; model: string; output: string; tokensUsed: number | null }) => (
                    <div
                      key={exec.id}
                      className="rounded-lg border p-3 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-muted-foreground">
                          {formatDate(exec.createdAt)}
                        </span>
                        <span className="text-muted-foreground">
                          {exec.model}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-muted-foreground">
                        {exec.output}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
