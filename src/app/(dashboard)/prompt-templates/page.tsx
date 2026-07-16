"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { PlusIcon, SearchIcon, SparklesIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TemplateCard } from "@/components/prompt-templates/template-card"
import { CategoryFilter } from "@/components/prompt-templates/category-filter"
import { TemplateForm } from "@/components/prompt-templates/template-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import {
  getTemplates,
  createTemplate,
  deleteTemplate,
  duplicateTemplate,
  togglePin,
  type PromptTemplateData,
} from "@/lib/prompt-templates/actions"

export default function PromptTemplatesPage() {
  const router = useRouter()
  const [templates, setTemplates] = useState<PromptTemplateData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editData, setEditData] = useState<PromptTemplateData | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PromptTemplateData | null>(null)

  const fetchTemplates = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getTemplates({
        search: search || undefined,
        category: category || undefined,
      })
      setTemplates(data)
    } catch {
      toast.error("Failed to load templates")
    } finally {
      setLoading(false)
    }
  }, [search, category])

  useEffect(() => {
    const timer = setTimeout(fetchTemplates, 300)
    return () => clearTimeout(timer)
  }, [fetchTemplates])

  const counts = templates.reduce(
    (acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  async function handleCreate(data: {
    name: string
    description: string
    content: string
    category: string
    tags: string[]
  }) {
    try {
      await createTemplate(data)
      toast.success("Template created")
      fetchTemplates()
    } catch {
      toast.error("Failed to create template")
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteTemplate(deleteTarget.id)
      toast.success("Template deleted")
      setDeleteTarget(null)
      fetchTemplates()
    } catch {
      toast.error("Failed to delete template")
    }
  }

  async function handleDuplicate(id: string) {
    try {
      await duplicateTemplate(id)
      toast.success("Template duplicated")
      fetchTemplates()
    } catch {
      toast.error("Failed to duplicate template")
    }
  }

  async function handleTogglePin(id: string) {
    try {
      await togglePin(id)
      fetchTemplates()
    } catch {
      toast.error("Failed to update pin")
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col gap-4 p-4 sm:p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <SparklesIcon className="size-6 text-violet-500" />
              Prompt Templates
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Create, manage, and execute AI prompt templates
            </p>
          </div>
          <Button onClick={() => { setEditData(null); setFormOpen(true) }}>
            <PlusIcon className="size-4 mr-2" />
            New Template
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="pl-9 h-9"
            />
          </div>
          <CategoryFilter
            selected={category}
            onSelect={setCategory}
            counts={counts}
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-border/50 bg-card p-4 space-y-3 animate-pulse"
              >
                <div className="flex items-start gap-2">
                  <div className="size-8 rounded-lg bg-muted" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-2/3" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-5 bg-muted rounded w-16" />
                  <div className="h-5 bg-muted rounded w-12" />
                </div>
                <div className="h-8 bg-muted rounded w-full" />
              </div>
            ))}
          </div>
        ) : templates.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <div className="size-16 rounded-2xl bg-violet-500/10 flex items-center justify-center">
              <SparklesIcon className="size-8 text-violet-500/40" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">No templates yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Create your first prompt template to get started
              </p>
            </div>
            <Button onClick={() => { setEditData(null); setFormOpen(true) }} size="sm">
              <PlusIcon className="size-4 mr-2" />
              Create Template
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onExecute={() =>
                  router.push(`/prompt-templates/${template.id}`)
                }
                onEdit={() => {
                  setEditData(template)
                  setFormOpen(true)
                }}
                onDuplicate={() => handleDuplicate(template.id)}
                onTogglePin={() => handleTogglePin(template.id)}
                onDelete={() => setDeleteTarget(template)}
              />
            ))}
          </div>
        )}
      </div>

      <TemplateForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={editData ? async (data) => {
          try {
            const { updateTemplate } = await import("@/lib/prompt-templates/actions")
            await updateTemplate(editData.id, data)
            toast.success("Template updated")
            fetchTemplates()
          } catch {
            toast.error("Failed to update template")
          }
        } : handleCreate}
        initialData={editData ? {
          name: editData.name,
          description: editData.description,
          content: editData.content,
          category: editData.category,
          tags: editData.tags,
        } : undefined}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => { if (!open) setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Template?"
        description={`This will permanently delete "${deleteTarget?.name}" and all its execution history. This action cannot be undone.`}
      />
    </div>
  )
}
