"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { PlusIcon, SearchIcon, SparklesIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TemplateCard } from "@/components/prompt-templates/template-card"
import { CategoryFilter } from "@/components/prompt-templates/category-filter"
import { TemplateForm } from "@/components/prompt-templates/template-form"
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
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchTemplates = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getTemplates({
        search: search || undefined,
        category: category || undefined,
      })
      setTemplates(data)
    } catch {
      console.error("Failed to fetch templates")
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
      fetchTemplates()
    } catch {
      console.error("Failed to create template")
    }
  }

  async function handleDelete() {
    if (!deleteId) return
    try {
      await deleteTemplate(deleteId)
      setDeleteId(null)
      fetchTemplates()
    } catch {
      console.error("Failed to delete template")
    }
  }

  async function handleDuplicate(id: string) {
    try {
      await duplicateTemplate(id)
      fetchTemplates()
    } catch {
      console.error("Failed to duplicate template")
    }
  }

  async function handleTogglePin(id: string) {
    try {
      await togglePin(id)
      fetchTemplates()
    } catch {
      console.error("Failed to toggle pin")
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
          <Button onClick={() => setFormOpen(true)}>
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
          <div className="flex items-center justify-center h-64">
            <Loader2Icon className="size-6 animate-spin text-muted-foreground/40" />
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
            <Button onClick={() => setFormOpen(true)} size="sm">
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
                onDuplicate={() => handleDuplicate(template.id)}
                onTogglePin={() => handleTogglePin(template.id)}
                onDelete={() => setDeleteId(template.id)}
              />
            ))}
          </div>
        )}
      </div>

      <TemplateForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleCreate}
      />

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="rounded-xl border bg-background p-6 shadow-lg max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold">Delete Template?</h3>
            <p className="text-sm text-muted-foreground mt-2">
              This will permanently delete this template and all its execution history. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setDeleteId(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
