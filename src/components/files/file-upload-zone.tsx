"use client"

import { useRef, useState, useCallback } from "react"
import { toast } from "sonner"
import { UploadIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { uploadFile } from "@/lib/files/actions"
import { ALLOWED_MIME_TYPES, FILE_CONFIG } from "@/lib/config/files"
import type { FileData } from "@/lib/files/actions"

function FileUploadZone({
  onUploadComplete,
  folder = "general",
}: {
  onUploadComplete: (file: FileData) => void
  folder?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleUpload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return

      setIsUploading(true)
      const file = files[0]

      try {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("folder", folder)

        const result = await uploadFile(formData)

        if (result.success) {
          onUploadComplete(result.data)
        } else {
          toast.error(result.error || "Upload failed")
        }
      } catch {
        toast.error("Upload failed. Please try again.")
      } finally {
        setIsUploading(false)
        if (inputRef.current) inputRef.current.value = ""
      }
    },
    [onUploadComplete, folder]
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
    handleUpload(e.dataTransfer.files)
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
        accept={accept}
        onChange={(e) => handleUpload(e.target.files)}
        className="hidden"
      />

      {isUploading ? (
        <Loader2Icon className="size-8 text-muted-foreground animate-spin" />
      ) : (
        <UploadIcon className="size-8 text-muted-foreground/50" />
      )}

      <div className="text-center">
        <p className="text-sm font-medium">
          {isUploading ? "Uploading..." : "Drop files here or click to upload"}
        </p>
        <p className="text-xs text-muted-foreground/50 mt-1">
          All file types up to {FILE_CONFIG.maxUploadSize / (1024 * 1024)}MB
        </p>
      </div>

      {!isUploading && (
        <Button type="button" variant="outline" size="sm" className="mt-2">
          Choose file
        </Button>
      )}
    </div>
  )
}

export { FileUploadZone }
