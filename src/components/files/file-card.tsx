"use client"

import {
  ImageIcon,
  FileTextIcon,
  Trash2Icon,
  ExternalLinkIcon,
} from "lucide-react"
import type { FileData } from "@/lib/files/actions"

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function FileCard({
  file,
  onDelete,
  onPreview,
}: {
  file: FileData
  onDelete: () => void
  onPreview: () => void
}) {
  const isImage = file.type === "image"

  return (
    <div className="group relative rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/[0.06] transition-all hover:ring-1 hover:ring-border/30 dark:hover:ring-white/12">
      <button
        type="button"
        onClick={onPreview}
        className="block w-full text-left"
      >
        {isImage ? (
          <div className="aspect-square overflow-hidden bg-muted/30">
            <img
              src={file.url}
              alt={file.name}
              className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="aspect-square flex items-center justify-center bg-muted/30">
            <FileTextIcon className="size-10 text-muted-foreground/30" />
          </div>
        )}
      </button>

      <div className="p-3 space-y-2">
        <p className="text-sm font-medium truncate" title={file.name}>
          {file.name}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground/50">
            {formatFileSize(file.size)}
          </span>
          <span className="text-[10px] text-muted-foreground/50">
            {new Date(file.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <a
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="rounded-md bg-background/80 backdrop-blur-sm p-1.5 hover:bg-background transition-colors"
        >
          <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
        </a>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="rounded-md bg-background/80 backdrop-blur-sm p-1.5 hover:bg-destructive/10 transition-colors"
        >
          <Trash2Icon className="size-3.5 text-destructive" />
        </button>
      </div>

      {isImage && (
        <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="rounded-md bg-background/80 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">
            <ImageIcon className="inline size-3 mr-0.5" />
            Image
          </span>
        </div>
      )}
    </div>
  )
}

export { FileCard, formatFileSize }
