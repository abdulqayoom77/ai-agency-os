"use client"

import { useRef, useState } from "react"
import { CameraIcon, XIcon, Loader2Icon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const MAX_FILE_SIZE = 2 * 1024 * 1024
const TARGET_SIZE = 256

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement("canvas")
        canvas.width = TARGET_SIZE
        canvas.height = TARGET_SIZE
        const ctx = canvas.getContext("2d")
        if (!ctx) {
          reject(new Error("Failed to get canvas context"))
          return
        }
        const min = Math.min(img.width, img.height)
        const sx = (img.width - min) / 2
        const sy = (img.height - min) / 2
        ctx.drawImage(img, sx, sy, min, min, 0, 0, TARGET_SIZE, TARGET_SIZE)
        resolve(canvas.toDataURL("image/jpeg", 0.85))
      }
      img.onerror = () => reject(new Error("Failed to load image"))
      img.src = reader.result as string
    }
    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsDataURL(file)
  })
}

function AvatarUpload({
  name,
  image,
  onImageChange,
}: {
  name: string | null
  image: string | null
  onImageChange: (dataUrl: string | null) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const currentImage = preview ?? image

  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??"

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_FILE_SIZE) {
      alert("Image must be less than 2MB")
      return
    }

    setIsProcessing(true)
    try {
      const dataUrl = await resizeImage(file)
      setPreview(dataUrl)
      onImageChange(dataUrl)
    } catch {
      alert("Failed to process image")
    } finally {
      setIsProcessing(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  function handleRemove() {
    setPreview(null)
    onImageChange(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex items-center gap-4">
      <div className="relative group">
        <Avatar className="size-20 ring-2 ring-border">
          <AvatarImage src={currentImage ?? undefined} alt={name ?? ""} className="object-cover" />
          <AvatarFallback className="bg-gradient-to-br from-primary to-[#8b5cf6] text-white text-lg font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isProcessing}
          className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <Loader2Icon className="size-5 text-white animate-spin" />
          ) : (
            <CameraIcon className="size-5 text-white" />
          )}
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Upload photo"}
        </Button>
        {currentImage && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            className="text-destructive hover:text-destructive"
          >
            <XIcon className="size-3" />
            Remove
          </Button>
        )}
        <p className="text-[10px] text-muted-foreground/50">JPEG, PNG or WebP. Max 2MB.</p>
      </div>
    </div>
  )
}

export { AvatarUpload }
