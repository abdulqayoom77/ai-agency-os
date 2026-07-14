"use client"

import { useRef, useState } from "react"
import { toast } from "sonner"
import { CameraIcon, XIcon, Loader2Icon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { uploadAvatar } from "@/lib/user-profile/actions"

function AvatarUpload({
  name,
  image,
  onImageChange,
}: {
  name: string | null
  image: string | null
  onImageChange: (url: string | null) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)

  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??"

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)

      const result = await uploadAvatar(formData)
      if (result.success) {
        onImageChange(result.data.url)
        toast.success("Avatar updated")
      } else {
        toast.error(result.error)
      }
    } catch {
      toast.error("Failed to upload avatar")
    } finally {
      setIsUploading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  function handleRemove() {
    onImageChange(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex items-center gap-4">
      <div className="relative group">
        <Avatar className="size-20 ring-2 ring-border">
          <AvatarImage src={image ?? undefined} alt={name ?? ""} className="object-cover" />
          <AvatarFallback className="bg-gradient-to-br from-primary to-[#8b5cf6] text-white text-lg font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer disabled:cursor-not-allowed"
        >
          {isUploading ? (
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
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload photo"}
        </Button>
        {image && (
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
