"use client"

import { useState, useEffect, useCallback } from "react"
import { toast } from "sonner"
import { PlusIcon, SearchIcon, BookOpenIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageContainer } from "@/components/shared/page-container"
import { EmptyState } from "@/components/shared/empty-state"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { CategoryFilter } from "@/components/knowledge-base/category-filter"
import { KnowledgeBaseCard } from "@/components/knowledge-base/knowledge-base-card"
import { KnowledgeBaseForm } from "@/components/knowledge-base/knowledge-base-form"
import { KnowledgeBaseSlideOver } from "@/components/knowledge-base/knowledge-base-slide-over"
import {
  getKnowledgeBaseItems,
  deleteKnowledgeBaseItem,
  toggleKnowledgeBasePin,
  type KnowledgeBaseData,
} from "@/lib/knowledge-base/actions"

function KnowledgeBasePage() {
  const [items, setItems] = useState<KnowledgeBaseData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<KnowledgeBaseData | null>(null)
  const [viewingItem, setViewingItem] = useState<KnowledgeBaseData | null>(null)
  const [deletingItem, setDeletingItem] = useState<KnowledgeBaseData | null>(null)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    const result = await getKnowledgeBaseItems(
      search || undefined,
      selectedCategory || undefined
    )
    if (result.success) {
      setItems(result.data)
    }
    setLoading(false)
  }, [search, selectedCategory])

  useEffect(() => {
    const timer = setTimeout(fetchItems, 300)
    return () => clearTimeout(timer)
  }, [fetchItems])

  async function handleDelete() {
    if (!deletingItem) return
    const result = await deleteKnowledgeBaseItem(deletingItem.id)
    if (result.success) {
      setItems((prev) => prev.filter((i) => i.id !== deletingItem.id))
      setDeletingItem(null)
    } else {
      toast.error(result.error)
    }
  }

  async function handlePin(id: string) {
    const result = await toggleKnowledgeBasePin(id)
    if (result.success) {
      setItems((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, isPinned: result.data.isPinned } : i
        )
      )
    } else {
      toast.error(result.error)
    }
  }

  const pinnedItems = items.filter((i) => i.isPinned)
  const unpinnedItems = items.filter((i) => !i.isPinned)

  return (
    <PageContainer>
      <div className="space-y-2 mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Knowledge Base</h1>
        <p className="text-sm text-muted-foreground">
          Store and organize reusable reference materials across projects.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/50" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="pl-9"
          />
        </div>
        <Button onClick={() => setShowForm(true)} className="shrink-0">
          <PlusIcon className="mr-1 size-4" />
          New Article
        </Button>
      </div>

      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-40 rounded-xl border border-border/50 bg-muted/30 animate-pulse"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={BookOpenIcon}
          title={search || selectedCategory ? "No results found" : "No articles yet"}
          description={
            search || selectedCategory
              ? "Try adjusting your search or filters."
              : "Create your first knowledge base article to get started."
          }
          action={
            search || selectedCategory ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("")
                  setSelectedCategory(null)
                }}
              >
                Clear filters
              </Button>
            ) : (
              <Button onClick={() => setShowForm(true)}>
                <PlusIcon className="mr-1 size-4" />
                New Article
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-6">
          {pinnedItems.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Pinned
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pinnedItems.map((item) => (
                  <KnowledgeBaseCard
                    key={item.id}
                    item={item}
                    onOpen={() => setViewingItem(item)}
                    onEdit={() => setEditingItem(item)}
                    onDelete={() => setDeletingItem(item)}
                    onPin={() => handlePin(item.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {unpinnedItems.length > 0 && (
            <div className="space-y-3">
              {pinnedItems.length > 0 && (
                <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  All Articles
                </h2>
              )}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {unpinnedItems.map((item) => (
                  <KnowledgeBaseCard
                    key={item.id}
                    item={item}
                    onOpen={() => setViewingItem(item)}
                    onEdit={() => setEditingItem(item)}
                    onDelete={() => setDeletingItem(item)}
                    onPin={() => handlePin(item.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background rounded-xl border border-border/50 shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">New Article</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
            <KnowledgeBaseForm
              onSuccess={() => {
                setShowForm(false)
                fetchItems()
              }}
            />
          </div>
        </div>
      )}

      {editingItem && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background rounded-xl border border-border/50 shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Edit Article</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditingItem(null)}>
                Cancel
              </Button>
            </div>
            <KnowledgeBaseForm
              item={editingItem}
              onSuccess={() => {
                setEditingItem(null)
                fetchItems()
              }}
            />
          </div>
        </div>
      )}

      <KnowledgeBaseSlideOver
        item={viewingItem}
        open={!!viewingItem}
        onClose={() => setViewingItem(null)}
      />

      <ConfirmDialog
        open={!!deletingItem}
        onOpenChange={(open) => !open && setDeletingItem(null)}
        onConfirm={handleDelete}
        title="Delete article"
        description={`Are you sure you want to delete "${deletingItem?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </PageContainer>
  )
}

export default KnowledgeBasePage
