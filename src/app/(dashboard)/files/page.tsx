"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { toast } from "sonner"
import {
  SearchIcon,
  FolderOpenIcon,
  ImageIcon,
  FileTextIcon,
  UploadIcon,
  FilmIcon,
  MusicIcon,
  FileIcon,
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
import { FileImageCard, FileRow } from "@/components/files/file-card"
import { FileUploadZone } from "@/components/files/file-upload-zone"
import { FilePreview } from "@/components/files/file-preview"
import { UploadQueue } from "@/components/files/upload/upload-queue"
import { useUpload } from "@/hooks/use-upload"
import {
  getFiles,
  deleteFile,
  renameFile,
  type FileData,
} from "@/lib/files/actions"
import {
  matchesFilterCategory,
  getFileTypeFromMime,
  type FilterCategory,
} from "@/lib/upload/cloudinary-helpers"

const FILTER_OPTIONS = [
  { key: "all" as FilterCategory, label: "All", icon: FolderOpenIcon },
  { key: "image" as FilterCategory, label: "Images", icon: ImageIcon },
  { key: "pdf" as FilterCategory, label: "PDFs", icon: FileTextIcon },
  { key: "document" as FilterCategory, label: "Documents", icon: FileTextIcon },
  { key: "video" as FilterCategory, label: "Videos", icon: FilmIcon },
  { key: "audio" as FilterCategory, label: "Audio", icon: MusicIcon },
  { key: "other" as FilterCategory, label: "Other", icon: FileIcon },
]

interface TypeSection {
  key: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  files: FileData[]
}

function FilesPage() {
  const [files, setFiles] = useState<FileData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<FilterCategory>("all")
  const [uploadOpen, setUploadOpen] = useState(false)
  const [previewingFile, setPreviewingFile] = useState<FileData | null>(null)
  const [deletingFile, setDeletingFile] = useState<FileData | null>(null)

  const handleUploadComplete = useCallback((file: FileData) => {
    setFiles((prev) => [file, ...prev])
  }, [])

  const upload = useUpload({
    folder: "general",
    onUploadComplete: handleUploadComplete,
  })

  const hasActiveUploads = upload.items.some(
    (i) => i.status === "uploading" || i.status === "processing" || i.status === "waiting"
  )

  const fetchFiles = useCallback(async () => {
    setLoading(true)
    const result = await getFiles(search || undefined)
    if (result.success) {
      setFiles(result.data)
    } else {
      toast.error(result.error)
    }
    setLoading(false)
  }, [search])

  useEffect(() => {
    const timer = setTimeout(fetchFiles, 300)
    return () => clearTimeout(timer)
  }, [fetchFiles])

  const filteredFiles = useMemo(() => {
    if (filterType === "all") return files
    return files.filter((f) => matchesFilterCategory(f.mimeType, filterType))
  }, [files, filterType])

  const filterCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      all: files.length,
      image: 0,
      pdf: 0,
      document: 0,
      video: 0,
      audio: 0,
      other: 0,
    }
    for (const f of files) {
      const cat = getFileTypeFromMime(f.mimeType)
      if (cat === "image") counts.image++
      else if (cat === "pdf") counts.pdf++
      else if (["doc", "sheet", "presentation"].includes(cat)) counts.document++
      else if (cat === "video") counts.video++
      else if (cat === "audio") counts.audio++
      else counts.other++
    }
    return counts
  }, [files])

  const sections = useMemo<TypeSection[]>(() => {
    if (filterType !== "all") return []

    const buckets: Record<string, FileData[]> = {}
    for (const f of filteredFiles) {
      const cat = getFileTypeFromMime(f.mimeType)
      let sectionKey: string
      if (cat === "image") sectionKey = "image"
      else if (cat === "pdf") sectionKey = "pdf"
      else if (["doc", "sheet", "presentation"].includes(cat)) sectionKey = "document"
      else if (cat === "video") sectionKey = "video"
      else if (cat === "audio") sectionKey = "audio"
      else sectionKey = "other"

      if (!buckets[sectionKey]) buckets[sectionKey] = []
      buckets[sectionKey].push(f)
    }

    const sectionMeta: Record<string, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
      image: { label: "Images", icon: ImageIcon },
      pdf: { label: "PDFs", icon: FileTextIcon },
      document: { label: "Documents", icon: FileTextIcon },
      video: { label: "Videos", icon: FilmIcon },
      audio: { label: "Audio", icon: MusicIcon },
      other: { label: "Other", icon: FileIcon },
    }

    const order = ["image", "pdf", "document", "video", "audio", "other"]
    return order
      .filter((key) => buckets[key] && buckets[key].length > 0)
      .map((key) => ({
        key,
        label: sectionMeta[key].label,
        icon: sectionMeta[key].icon,
        files: buckets[key],
      }))
  }, [filteredFiles, filterType])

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

  async function handleRename(id: string, newName: string) {
    const result = await renameFile(id, newName)
    if (result.success) {
      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, name: result.data.name } : f)))
      toast.success("File renamed")
    } else {
      toast.error(result.error)
    }
  }

  const activeFilters = search || filterType !== "all"

  function renderFileList(fileList: FileData[], isImageSection = false) {
    if (isImageSection) {
      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {fileList.map((file) => (
            <FileImageCard
              key={file.id}
              file={file}
              onPreview={() => setPreviewingFile(file)}
              onDelete={() => setDeletingFile(file)}
              onRename={(name) => handleRename(file.id, name)}
            />
          ))}
        </div>
      )
    }
    return (
      <div className="flex flex-col gap-1.5">
        {fileList.map((file) => (
          <FileRow
            key={file.id}
            file={file}
            onDelete={() => setDeletingFile(file)}
            onRename={(name) => handleRename(file.id, name)}
          />
        ))}
      </div>
    )
  }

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

      <div className="flex gap-2 mt-4 overflow-x-auto pb-1 -mb-1">
        {FILTER_OPTIONS.map((f) => {
          const count = filterCounts[f.key]
          if (f.key !== "all" && count === 0) return null
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilterType(f.key)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filterType === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              }`}
            >
              <f.icon className="size-3" />
              {f.label}
              <span className="opacity-60">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-border/50 bg-muted/20 px-4 py-3 animate-pulse"
              >
                <div className="size-10 rounded-md bg-muted/50" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 bg-muted/50 rounded w-1/3" />
                  <div className="h-2.5 bg-muted/30 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredFiles.length === 0 ? (
          <EmptyState
            icon={FolderOpenIcon}
            title={activeFilters ? "No files found" : "No files yet"}
            description={
              activeFilters
                ? "Try adjusting your search or filters."
                : "Upload your first file to get started."
            }
            action={
              activeFilters ? (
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
        ) : filterType === "all" ? (
          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.key}>
                <div className="flex items-center gap-2 mb-2.5">
                  <section.icon className="size-4 text-muted-foreground" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {section.label}
                  </h2>
                  <span className="text-[10px] text-muted-foreground/50">
                    {section.files.length}
                  </span>
                </div>
                {renderFileList(section.files, section.key === "image")}
              </div>
            ))}
          </div>
        ) : (
          renderFileList(filteredFiles)
        )}
      </div>

      <Sheet open={uploadOpen} onOpenChange={setUploadOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Upload files</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FileUploadZone
              isUploading={hasActiveUploads}
              onFilesSelected={(files) => {
                upload.addFiles(files)
                setUploadOpen(false)
              }}
            />
          </div>
        </SheetContent>
      </Sheet>

      <UploadQueue
        items={upload.items}
        formatBytes={upload.formatBytes}
        formatSpeed={upload.formatSpeed}
        formatTimeRemaining={upload.formatTimeRemaining}
        onCancel={upload.cancelUpload}
        onRetry={upload.retryUpload}
        onDismiss={upload.removeItem}
        onClearCompleted={upload.clearCompleted}
        onAddFiles={upload.addFiles}
      />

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
