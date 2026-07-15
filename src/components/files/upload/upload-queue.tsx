"use client"

import { useState, useRef, useCallback } from "react"
import { UploadIcon, ChevronUpIcon, ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { UploadItem } from "./upload-item"
import type { UploadItem as UploadItemType } from "@/hooks/use-upload"

function UploadQueue({
  items,
  formatBytes,
  formatSpeed,
  formatTimeRemaining,
  onCancel,
  onRetry,
  onDismiss,
  onClearCompleted,
  onAddFiles,
}: {
  items: UploadItemType[]
  formatBytes: (bytes: number) => string
  formatSpeed: (bytesPerSecond: number) => string
  formatTimeRemaining: (seconds: number) => string
  onCancel: (id: string) => void
  onRetry: (id: string) => void
  onDismiss: (id: string) => void
  onClearCompleted: () => void
  onAddFiles: (files: FileList | File[]) => void
}) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activeCount = items.filter(
    (i) => i.status === "uploading" || i.status === "processing" || i.status === "waiting"
  ).length
  const completedCount = items.filter((i) => i.status === "completed").length

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.dataTransfer.files.length > 0) {
        onAddFiles(e.dataTransfer.files)
      }
    },
    [onAddFiles]
  )

  if (items.length === 0) return null

  return (
    <div
      className="fixed bottom-4 right-4 z-50 w-[380px] max-w-[calc(100vw-2rem)] rounded-xl border border-border/50 bg-background/95 backdrop-blur-xl shadow-2xl shadow-black/20 dark:shadow-black/40"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="relative">
            <UploadIcon className="size-4 text-muted-foreground" />
            {activeCount > 0 && (
              <span className="absolute -top-1 -right-1 size-2 rounded-full bg-primary animate-pulse" />
            )}
          </div>
          <span className="text-xs font-semibold">
            Uploads
          </span>
          <span className="text-[10px] text-muted-foreground/60">
            {activeCount > 0
              ? `${activeCount} active`
              : completedCount > 0
                ? `${completedCount} done`
                : `${items.length} files`}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          {completedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-[10px] text-muted-foreground"
              onClick={onClearCompleted}
            >
              Clear done
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="size-6 p-0"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            {isCollapsed ? (
              <ChevronUpIcon className="size-3.5" />
            ) : (
              <ChevronDownIcon className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
          {items.map((item) => (
            <UploadItem
              key={item.id}
              item={item}
              formatBytes={formatBytes}
              formatSpeed={formatSpeed}
              formatTimeRemaining={formatTimeRemaining}
              onCancel={() => onCancel(item.id)}
              onRetry={() => onRetry(item.id)}
              onDismiss={() => onDismiss(item.id)}
            />
          ))}
        </div>
      )}

      {isCollapsed && activeCount > 0 && (
        <div className="px-4 py-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <div className="size-1.5 rounded-full bg-primary animate-pulse" />
            <span>{activeCount} uploading...</span>
          </div>
        </div>
      )}

      <div className="border-t border-border/50 px-3 py-2">
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) {
              onAddFiles(e.target.files)
              e.target.value = ""
            }
          }}
        />
        <Button
          variant="ghost"
          size="sm"
          className="w-full h-7 text-[11px] text-muted-foreground hover:text-foreground"
          onClick={() => inputRef.current?.click()}
        >
          <UploadIcon className="mr-1.5 size-3" />
          Add more files
        </Button>
      </div>
    </div>
  )
}

export { UploadQueue }
