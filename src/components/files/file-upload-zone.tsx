"use client"

import { useRef, useState, useCallback } from "react"
import { UploadIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ALLOWED_MIME_TYPES, FILE_CONFIG } from "@/lib/config/files"

function FileUploadZone({
  onFilesSelected,
  isUploading = false,
}: {
  onFilesSelected: (files: FileList | File[]) => void
  isUploading?: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return
      onFilesSelected(files)
      if (inputRef.current) inputRef.current.value = ""
    },
    [onFilesSelected]
  )

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const accept = ALLOWED_MIME_TYPES.join(",")

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !isUploading && inputRef.current?.click()}
      className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-all cursor-pointer ${
        isDragOver
          ? "border-primary bg-primary/5"
          : "border-border/50 hover:border-border hover:bg-muted/20"
      } ${isUploading ? "pointer-events-none opacity-60" : ""}`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {isUploading ? (
        <Loader2Icon className="size-8 text-muted-foreground animate-spin" />
      ) : (
        <UploadIcon className="size-8 text-muted-foreground/50" />
      )}

      <div className="text-center">
        <p className="text-sm font-medium">
          {isDragOver
            ? "Drop files here"
            : "Drop files here or click to upload"}
        </p>
        <p className="text-xs text-muted-foreground/50 mt-1">
          All file types up to {FILE_CONFIG.maxUploadSize / (1024 * 1024)}MB
        </p>
      </div>

      {!isUploading && (
        <Button type="button" variant="outline" size="sm" className="mt-2">
          Choose files
        </Button>
      )}
    </div>
  )
}

export { FileUploadZone }
