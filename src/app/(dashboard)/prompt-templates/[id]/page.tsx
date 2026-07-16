"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeftIcon,
  CopyIcon,
  CheckIcon,
  SparklesIcon,
  ClockIcon,
  AlertCircleIcon,
  PencilIcon,
  Trash2Icon,
  PinIcon,
  CopyPlusIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { VariablePanel } from "@/components/prompt-templates/variable-panel"
import { ExecutionPanel } from "@/components/prompt-templates/execution-panel"
import { TemplateForm } from "@/components/prompt-templates/template-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import {
  getTemplate,
  executePrompt,
  deleteTemplate,
  duplicateTemplate,
  togglePin,
  updateTemplate,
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
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true
    async function load() {
      try {
        const { id } = await params
        const data = await getTemplate(id)
        setTemplate(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load template")
      } finally {
        setLoading(false)
      }
    }
    load()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function refreshTemplate() {
    const { id } = await params
    const data = await getTemplate(id)
    setTemplate(data)
  }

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
      await refreshTemplate()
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
    toast.success("Copied to clipboard")
  }

  async function handleEdit(data: {
    name: string
    description: string
    content: string
    category: string
    tags: string[]
  }) {
    if (!template) return
    try {
      await updateTemplate(template.id, data)
      toast.success("Template updated")
      setEditOpen(false)
      await refreshTemplate()
    } catch {
      toast.error("Failed to update template")
    }
  }

  async function handleDelete() {
    if (!template) return
    try {
      await deleteTemplate(template.id)
      toast.success("Template deleted")
      router.push("/prompt-templates")
    } catch {
      toast.error("Failed to delete template")
    }
  }

  async function handleDuplicate() {
    if (!template) return
    try {
      await duplicateTemplate(template.id)
      toast.success("Template duplicated")
      await refreshTemplate()
    } catch {
      toast.error("Failed to duplicate template")
    }
  }

  async function handleTogglePin() {
    if (!template) return
    try {
      await togglePin(template.id)
      await refreshTemplate()
    } catch {
      toast.error("Failed to update pin")
    }
  }

  async function handleSaveToKB(title: string, content: string) {
    const { createKnowledgeBaseItem } = await import("@/lib/knowledge-base/actions")
    const result = await createKnowledgeBaseItem({
      title,
      content,
      category: "General",
      tags: ["prompt-template", template?.category ?? "general"],
    })
    if (!result.success) throw new Error(result.error)
  }

  if (loading) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 p-4 sm:p-6 border-b border-border/50">
          <div className="h-8 w-16 bg-muted rounded animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-5 bg-muted rounded w-48 animate-pulse" />
            <div className="h-3 bg-muted rounded w-64 animate-pulse" />
          </div>
        </div>
        <div className="flex-1 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="h-40 bg-muted rounded-lg animate-pulse" />
              <div className="h-32 bg-muted rounded-lg animate-pulse" />
            </div>
            <div className="space-y-4">
              <div className="h-48 bg-muted rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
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
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" className="cursor-pointer" onClick={handleTogglePin}>
            <PinIcon className={`size-4 ${template.isPinned ? "fill-primary text-primary" : ""}`} />
          </Button>
          <Button variant="ghost" size="sm" className="cursor-pointer" onClick={handleDuplicate}>
            <CopyPlusIcon className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" className="cursor-pointer" onClick={() => setEditOpen(true)}>
            <PencilIcon className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" className="cursor-pointer text-destructive hover:text-destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2Icon className="size-4" />
          </Button>
          <Button variant="outline" size="sm" className="cursor-pointer" onClick={handleCopyContent}>
            {copied ? (
              <CheckIcon className="size-3.5 mr-1.5 text-green-500" />
            ) : (
              <CopyIcon className="size-3.5 mr-1.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Template Content</h3>
              <div className="rounded-lg border bg-muted/30 p-4 max-h-64 overflow-auto">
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
                templateName={template.name}
                onSaveToKB={handleSaveToKB}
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
                      className="rounded-lg border border-border/50 bg-card p-3 text-xs transition-colors hover:bg-muted/30"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-muted-foreground font-medium">
                          {formatDate(exec.createdAt)}
                        </span>
                        <div className="flex items-center gap-2">
                          {exec.tokensUsed && (
                            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                              {exec.tokensUsed} tokens
                            </span>
                          )}
                          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {exec.model}
                          </span>
                        </div>
                      </div>
                      <p className="line-clamp-2 text-muted-foreground leading-relaxed">
                        {exec.output}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {template.executions && template.executions.length === 0 && (
              <div className="rounded-lg border border-dashed border-border/50 p-6 text-center">
                <ClockIcon className="size-8 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No executions yet</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Execute this template to see history</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <TemplateForm
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
        initialData={{
          name: template.name,
          description: template.description,
          content: template.content,
          category: template.category,
          tags: template.tags,
        }}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDelete}
        title="Delete Template?"
        description={`This will permanently delete "${template.name}" and all its execution history. This action cannot be undone.`}
      />
    </div>
  )
}
