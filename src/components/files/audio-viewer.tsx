"use client"

import { MusicIcon } from "lucide-react"

export function AudioViewer({ url, name }: { url: string; name: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6">
      <div className="size-24 rounded-full bg-muted/50 flex items-center justify-center">
        <MusicIcon className="size-12 text-muted-foreground/30" />
      </div>
      <p className="text-sm font-medium text-foreground">{name}</p>
      <audio src={url} controls className="w-full max-w-md" preload="metadata">
        Your browser does not support audio playback.
      </audio>
    </div>
  )
}
