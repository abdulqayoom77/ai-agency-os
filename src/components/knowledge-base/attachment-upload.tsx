"use client"

import { useRef, useState } from "react"
import { UploadIcon, XIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"

const MAX_FILE_SIZE = 5 * 1024 * 1024
const MAX_IMAGES = 10

type Attachment = {
  url: string
  name: string
  size: number
}

function AttachmentUpload({
  attachments,
  onChange,
}: {
  attachments: Attachment[]
  onChange: (attachments: Attachment[]) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  async function handleFiles(files: FileList | null) {
    if (!files) return

    const remaining = MAX_IMAGES - attachments.length
    if (remaining <= 0) return

    setIsProcessing(true)
    const newAttachments: Attachment[] = []

    const filesToProcess = Array.from(files).slice(0, remaining)

    for (const file of filesToProcess) {
      if (file.size > MAX_FILE_SIZE) continue
      if (!file.type.startsWith("image/")) continue

      try {
        const dataUrl = await readFileAsDataUrl(file)
        newAttachments.push({
          url: dataUrl,
          name: file.name,
          size: file.size,
        })
      } catch {
        // skip failed files
      }
    }

    if (newAttachments.length > 0) {
      onChange([...attachments, ...newAttachments])
    }

    setIsProcessing(false)
    if (inputRef.current) inputRef.current.value = ""
  }

  function removeAttachment(index: number) {
    onChange(attachments.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {attachments.map((att, i) => (
          <div
            key={i}
            className="relative group size-20 overflow-hidden rounded-lg border border-border/50"
          >
            <img
              src={att.url}
              alt={att.name}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={() => removeAttachment(i)}
              className="absolute top-1 right-1 rounded-full bg-black/60 p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <XIcon className="size-3 text-white" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-1 py-0.5">
              <p className="text-[9px] text-white truncate">{att.name}</p>
            </div>
          </div>
        ))}
      </div>

      {attachments.length < MAX_IMAGES && (
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={isProcessing}
            className="h-8"
          >
            {isProcessing ? (
              <Loader2Icon className="mr-1 size-3 animate-spin" />
            ) : (
              <UploadIcon className="mr-1 size-3" />
            )}
            {isProcessing ? "Processing..." : "Add images"}
          </Button>
          <span className="text-[10px] text-muted-foreground/50">
            {attachments.length}/{MAX_IMAGES} images. Max 5MB each.
          </span>
        </div>
      )}
    </div>
  )
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsDataURL(file)
  })
}

export { AttachmentUpload }
export type { Attachment }
