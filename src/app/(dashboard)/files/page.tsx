"use client"

import { useState, useEffect, useCallback } from "react"
import { toast } from "sonner"
import {
  SearchIcon,
  FolderOpenIcon,
  ImageIcon,
  FileTextIcon,
  UploadIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { PageContainer } from "@/components/shared/page-container"
import { EmptyState } from "@/components/shared/empty-state"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { FileCard } from "@/components/files/file-card"
import { FileUploadZone } from "@/components/files/file-upload-zone"
import { FilePreview } from "@/components/files/file-preview"
import {
  getFiles,
  deleteFile,
  type FileData,
} from "@/lib/files/actions"

type FilterType = "all" | "image" | "document"

function FilesPage() {
  const [files, setFiles] = useState<FileData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<FilterType>("all")
  const [uploadOpen, setUploadOpen] = useState(false)
  const [previewingFile, setPreviewingFile] = useState<FileData | null>(null)
  const [deletingFile, setDeletingFile] = useState<FileData | null>(null)

  const fetchFiles = useCallback(async () => {
    setLoading(true)
    const result = await getFiles(
      search || undefined,
      filterType === "all" ? undefined : filterType
    )
    if (result.success) {
      setFiles(result.data)
    } else {
      toast.error(result.error)
    }
    setLoading(false)
  }, [search, filterType])

  useEffect(() => {
    const timer = setTimeout(fetchFiles, 300)
    return () => clearTimeout(timer)
  }, [fetchFiles])

  async function handleDelete() {
    if (!deletingFile) return
    const result = await deleteFile(deletingFile.id)
    if (result.success) {
      setFiles((prev) => prev.filter((f) => f.id !== deletingFile.id))
      setDeletingFile(null)
    } else {
      toast.error(result.error)
    }
  }

  const imageCount = files.filter((f) => f.type === "image").length
  const docCount = files.filter((f) => f.type === "document").length

  return (
    <PageContainer>
      <div className="space-y-2 mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Files</h1>
        <p className="text-sm text-muted-foreground">
          Manage your uploaded images and documents.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/50" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="pl-9"
          />
        </div>
        <Button onClick={() => setUploadOpen(true)} className="shrink-0 gap-1.5">
          <UploadIcon className="size-4" />
          Upload file
        </Button>
      </div>

      <div className="flex gap-2 mt-4">
        {([
          { key: "all", label: "All", count: files.length, icon: FolderOpenIcon },
          { key: "image", label: "Images", count: imageCount, icon: ImageIcon },
          { key: "document", label: "Documents", count: docCount, icon: FileTextIcon },
        ] as const).map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilterType(f.key)}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filterType === f.key
                ? "bg-primary text-primary-foreground"
                : "bg-muted/50 text-muted-foreground hover:bg-muted"
            }`}
          >
            <f.icon className="size-3" />
            {f.label}
            <span className="opacity-60">{f.count}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-xl border border-border/50 bg-muted/30 animate-pulse"
            />
          ))}
        </div>
      ) : files.length === 0 ? (
        <EmptyState
          icon={FolderOpenIcon}
          title={search || filterType !== "all" ? "No files found" : "No files yet"}
          description={
            search || filterType !== "all"
              ? "Try adjusting your search or filters."
              : "Upload your first file to get started."
          }
          action={
            search || filterType !== "all" ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("")
                  setFilterType("all")
                }}
              >
                Clear filters
              </Button>
            ) : (
              <Button onClick={() => setUploadOpen(true)}>
                Upload file
              </Button>
            )
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
          {files.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              onPreview={() => setPreviewingFile(file)}
              onDelete={() => setDeletingFile(file)}
            />
          ))}
        </div>
      )}

      <Sheet open={uploadOpen} onOpenChange={setUploadOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Upload file</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FileUploadZone
              folder="general"
              onUploadComplete={(file) => {
                setFiles((prev) => [file, ...prev])
                setUploadOpen(false)
                toast.success("File uploaded")
              }}
            />
          </div>
        </SheetContent>
      </Sheet>

      <FilePreview
        file={previewingFile}
        open={!!previewingFile}
        onClose={() => setPreviewingFile(null)}
      />

      <ConfirmDialog
        open={!!deletingFile}
        onOpenChange={(open) => !open && setDeletingFile(null)}
        onConfirm={handleDelete}
        title="Delete file"
        description={`Are you sure you want to delete "${deletingFile?.name}"? This will permanently remove it from storage.`}
        confirmLabel="Delete"
      />
    </PageContainer>
  )
}

export default FilesPage
