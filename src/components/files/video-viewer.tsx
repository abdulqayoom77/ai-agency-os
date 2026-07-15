"use client"

export function VideoViewer({ url }: { url: string }) {
  return (
    <div className="flex items-center justify-center h-full bg-black">
      <video src={url} controls className="max-w-full max-h-full" preload="metadata">
        <track kind="captions" />
        Your browser does not support video playback.
      </video>
    </div>
  )
}
