"use client"

import {
  CheckCircle2Icon,
  XCircleIcon,
  XIcon,
  RotateCwIcon,
  Loader2Icon,
  ClockIcon,
  FileIcon,
  ImageIcon,
  FilmIcon,
  MusicIcon,
  FileTextIcon,
  ArchiveIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProgressBar } from "./progress-bar"
import type { UploadItem as UploadItemType } from "@/hooks/use-upload"

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  image: ImageIcon,
  video: FilmIcon,
  audio: MusicIcon,
  pdf: FileTextIcon,
  doc: FileTextIcon,
  sheet: FileTextIcon,
  presentation: FileTextIcon,
  archive: ArchiveIcon,
  text: FileTextIcon,
  file: FileIcon,
}

function getIconType(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "image"
  if (mimeType.startsWith("video/")) return "video"
  if (mimeType.startsWith("audio/")) return "audio"
  if (mimeType === "application/pdf") return "pdf"
  if (mimeType.includes("zip") || mimeType.includes("rar") || mimeType.includes("7z") || mimeType.includes("compressed"))
    return "archive"
  if (mimeType.includes("word") || mimeType.includes("document"))
    return "doc"
  if (mimeType.includes("sheet") || mimeType.includes("excel"))
    return "sheet"
  if (mimeType.includes("presentation") || mimeType.includes("powerpoint"))
    return "presentation"
  if (mimeType.startsWith("text/")) return "text"
  return "file"
}

function UploadItem({
  item,
  formatBytes,
  formatSpeed,
  formatTimeRemaining,
  onCancel,
  onRetry,
  onDismiss,
}: {
  item: UploadItemType
  formatBytes: (bytes: number) => string
  formatSpeed: (bytesPerSecond: number) => string
  formatTimeRemaining: (seconds: number) => string
  onCancel: () => void
  onRetry: () => void
  onDismiss: () => void
}) {
  const iconType = getIconType(item.file.type)
  const Icon = ICON_MAP[iconType] ?? FileIcon

  const statusConfig = {
    waiting: {
      label: "Waiting...",
      color: "text-muted-foreground",
      icon: <ClockIcon className="size-3.5" />,
    },
    uploading: {
      label: "Uploading...",
      color: "text-primary",
      icon: <Loader2Icon className="size-3.5 animate-spin" />,
    },
    processing: {
      label: "Processing...",
      color: "text-primary",
      icon: <Loader2Icon className="size-3.5 animate-spin" />,
    },
    completed: {
      label: "Done",
      color: "text-emerald-500",
      icon: <CheckCircle2Icon className="size-3.5" />,
    },
    failed: {
      label: "Failed",
      color: "text-destructive",
      icon: <XCircleIcon className="size-3.5" />,
    },
    cancelled: {
      label: "Cancelled",
      color: "text-muted-foreground",
      icon: <XCircleIcon className="size-3.5" />,
    },
  }

  const statusInfo = statusConfig[item.status]

  return (
    <div className="group flex items-center gap-3 rounded-lg border border-border/40 bg-card px-3 py-2.5 transition-colors hover:bg-muted/20">
      <div className="size-8 shrink-0 rounded-md bg-muted/50 flex items-center justify-center">
        <Icon className="size-4 text-muted-foreground/60" />
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium truncate" title={item.name}>
            {item.name}
          </p>
          <div className="flex shrink-0 items-center gap-1">
            {item.status === "waiting" || item.status === "uploading" ? (
              <Button
                variant="ghost"
                size="sm"
                className="size-6 p-0"
                onClick={onCancel}
                title="Cancel"
              >
                <XIcon className="size-3 text-muted-foreground hover:text-foreground" />
              </Button>
            ) : item.status === "failed" ? (
              <Button
                variant="ghost"
                size="sm"
                className="size-6 p-0"
                onClick={onRetry}
                title="Retry"
              >
                <RotateCwIcon className="size-3 text-muted-foreground hover:text-foreground" />
              </Button>
            ) : item.status === "completed" ? (
              <Button
                variant="ghost"
                size="sm"
                className="size-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={onDismiss}
                title="Dismiss"
              >
                <XIcon className="size-3 text-muted-foreground hover:text-foreground" />
              </Button>
            ) : null}
          </div>
        </div>

        {(item.status === "uploading" || item.status === "processing") && (
          <ProgressBar value={item.progress} status={item.status} />
        )}
        {item.status === "completed" && (
          <ProgressBar value={100} status="completed" />
        )}
        {item.status === "failed" && (
          <ProgressBar value={item.progress} status="failed" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={statusInfo.color}>{statusInfo.icon}</span>
            <span className={`text-[10px] font-medium ${statusInfo.color}`}>
              {statusInfo.label}
            </span>
          </div>

          {item.status === "uploading" && (
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60">
              <span>
                {formatBytes(item.uploadedBytes)} / {formatBytes(item.size)}
              </span>
              {item.speed > 0 && <span>{formatSpeed(item.speed)}</span>}
              {item.estimatedTimeRemaining !== null &&
                item.estimatedTimeRemaining > 0 && (
                  <span>{formatTimeRemaining(item.estimatedTimeRemaining)}</span>
                )}
            </div>
          )}

          {item.status === "completed" && (
            <span className="text-[10px] text-muted-foreground/60">
              {formatBytes(item.size)}
            </span>
          )}

          {item.status === "failed" && item.error && (
            <span className="text-[10px] text-destructive truncate max-w-[200px]" title={item.error}>
              {item.error}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export { UploadItem }
