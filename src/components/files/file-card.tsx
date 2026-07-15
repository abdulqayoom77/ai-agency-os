"use client"

import { useState, useRef, useEffect } from "react"
import {
  ImageIcon,
  FileTextIcon,
  Trash2Icon,
  ExternalLinkIcon,
  DownloadIcon,
  PencilIcon,
  CheckIcon,
  XIcon,
  FilmIcon,
  MusicIcon,
  ArchiveIcon,
  FileSpreadsheetIcon,
  PresentationIcon,
  FileIcon,
} from "lucide-react"
import type { FileData } from "@/lib/files/actions"
import {
  getFileIcon,
  getFileTypeStyle,
} from "@/lib/upload/cloudinary-helpers"
import type { FileMetadata } from "@/lib/upload/cloudinary-helpers"
import { formatFileSize, normalizeFileName, triggerDownload } from "./file-preview-utils"

const ICON_MAP = {
  image: ImageIcon,
  video: FilmIcon,
  audio: MusicIcon,
  pdf: FileTextIcon,
  doc: FileTextIcon,
  sheet: FileSpreadsheetIcon,
  presentation: PresentationIcon,
  archive: ArchiveIcon,
  text: FileTextIcon,
  file: FileIcon,
} as const

function FileImageCard({
  file,
  onDelete,
  onPreview,
  onRename,
}: {
  file: FileData
  onDelete: () => void
  onPreview: () => void
  onRename: (newName: string) => void
}) {
  const thumbnailUrl = file.type === "image" ? file.previewUrl : null
  const cleanName = normalizeFileName(file.name)
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState(cleanName)
  const inputRef = useRef<HTMLInputElement>(null)
  const committedRef = useRef(false)

  useEffect(() => {
    if (editing) {
      committedRef.current = false
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  function commit() {
    if (committedRef.current) return
    committedRef.current = true
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== cleanName) {
      onRename(trimmed)
    } else {
      setEditValue(cleanName)
    }
    setEditing(false)
  }

  return (
    <div className="group relative rounded-xl border border-border/50 border-l-[3px] border-l-transparent dark:border-l-transparent bg-card overflow-hidden shadow-sm shadow-black/20 dark:shadow-black/40 transition-all hover:ring-1 hover:ring-border/30 dark:hover:ring-white/12">
      <button
        type="button"
        onClick={onPreview}
        className="block w-full text-left"
      >
        <div className="aspect-square overflow-hidden bg-muted/30">
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={file.name}
              className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <div className="size-full flex items-center justify-center">
              <ImageIcon className="size-8 text-muted-foreground/20" />
            </div>
          )}
        </div>
      </button>

      <div className="p-2 space-y-1">
        {editing ? (
          <div className="flex items-center gap-1">
            <input
              ref={inputRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={commit}
              onKeyDown={(e) => {
                if (e.key === "Enter") commit()
                if (e.key === "Escape") { setEditValue(cleanName); setEditing(false) }
              }}
              className="flex-1 min-w-0 rounded border border-border bg-background px-1.5 py-0.5 text-xs font-medium outline-none focus:ring-1 focus:ring-ring"
            />
            <button type="button" onClick={commit} className="rounded p-0.5 hover:bg-muted transition-colors" title="Save">
              <CheckIcon className="size-3 text-green-600" />
            </button>
            <button type="button" onClick={() => { setEditValue(cleanName); setEditing(false) }} className="rounded p-0.5 hover:bg-muted transition-colors" title="Cancel">
              <XIcon className="size-3 text-muted-foreground" />
            </button>
          </div>
        ) : (
          <p className="text-xs font-medium truncate" title={cleanName}>
            {cleanName}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground/50">
            {formatFileSize(file.size)}
          </span>
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setEditValue(cleanName); setEditing(true) }}
              className="rounded p-0.5 hover:bg-muted transition-colors"
              title="Rename"
            >
              <PencilIcon className="size-3 text-muted-foreground" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); window.open(file.previewUrl, "_blank") }}
              className="rounded p-0.5 hover:bg-muted transition-colors"
              title="Open in new tab"
            >
              <ExternalLinkIcon className="size-3 text-muted-foreground" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); triggerDownload(file.downloadUrl, file.name) }}
              className="rounded p-0.5 hover:bg-muted transition-colors"
              title="Download"
            >
              <DownloadIcon className="size-3 text-muted-foreground" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onDelete() }}
              className="rounded p-0.5 hover:bg-destructive/10 transition-colors"
              title="Delete"
            >
              <Trash2Icon className="size-3 text-destructive" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FileRow({
  file,
  onDelete,
  onRename,
}: {
  file: FileData
  onDelete: () => void
  onRename: (newName: string) => void
}) {
  const metadata: FileMetadata = {
    publicId: file.publicId,
    resourceType: file.resourceType as FileMetadata["resourceType"],
    format: file.format,
    name: file.name,
    mimeType: file.mimeType,
  }

  const iconType = getFileIcon(metadata)
  const style = getFileTypeStyle(iconType)
  const IconComponent = ICON_MAP[iconType as keyof typeof ICON_MAP] ?? FileIcon
  const cleanName = normalizeFileName(file.name)
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState(cleanName)
  const inputRef = useRef<HTMLInputElement>(null)
  const committedRef = useRef(false)

  useEffect(() => {
    if (editing) {
      committedRef.current = false
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  function commit() {
    if (committedRef.current) return
    committedRef.current = true
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== cleanName) {
      onRename(trimmed)
    } else {
      setEditValue(cleanName)
    }
    setEditing(false)
  }

  return (
    <div className={`group flex items-center gap-3 rounded-lg border border-border/50 border-l-[3px] ${style.border} ${style.darkBorder} bg-card px-3 py-2.5 sm:px-4 sm:py-3 transition-colors hover:bg-muted/30`}>
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-md ${style.bg} ${style.darkBg}`}
      >
        <IconComponent className={`size-5 ${style.iconColor} ${style.darkIconColor}`} />
      </div>

      <div className="min-w-0 flex-1">
        {editing ? (
          <div className="flex items-center gap-1.5">
            <input
              ref={inputRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={commit}
              onKeyDown={(e) => {
                if (e.key === "Enter") commit()
                if (e.key === "Escape") { setEditValue(cleanName); setEditing(false) }
              }}
              className="flex-1 min-w-0 rounded border border-border bg-background px-2 py-1 text-sm font-medium outline-none focus:ring-1 focus:ring-ring"
            />
            <button type="button" onClick={commit} className="rounded p-1 hover:bg-muted transition-colors" title="Save">
              <CheckIcon className="size-3.5 text-green-600" />
            </button>
            <button type="button" onClick={() => { setEditValue(cleanName); setEditing(false) }} className="rounded p-1 hover:bg-muted transition-colors" title="Cancel">
              <XIcon className="size-3.5 text-muted-foreground" />
            </button>
          </div>
        ) : (
          <p className="text-sm font-medium truncate" title={cleanName}>
            {cleanName}
          </p>
        )}
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={`rounded-[4px] ${style.badge} ${style.darkBadge} px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wider`}
          >
            {style.label}
          </span>
          <span className="text-[11px] text-muted-foreground/60">
            {formatFileSize(file.size)}
          </span>
          <span className="text-[11px] text-muted-foreground/40 hidden sm:inline">·</span>
          <span className="text-[11px] text-muted-foreground/60 hidden sm:inline">
            {new Date(file.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => { setEditValue(cleanName); setEditing(true) }}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          title="Rename"
        >
          <PencilIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => window.open(file.previewUrl, "_blank")}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          title="Open in new tab"
        >
          <ExternalLinkIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => triggerDownload(file.downloadUrl, file.name)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          title="Download"
        >
          <DownloadIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete()}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          title="Delete"
        >
          <Trash2Icon className="size-4" />
        </button>
      </div>
    </div>
  )
}

export { FileImageCard, FileRow, formatFileSize }
