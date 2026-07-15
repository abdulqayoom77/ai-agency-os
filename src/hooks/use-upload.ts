"use client"

import { useState, useCallback, useRef } from "react"
import {
  ALLOWED_MIME_TYPES,
  DANGEROUS_EXTENSIONS,
  EXTENSION_MIME_MAP,
  FILE_CONFIG,
} from "@/lib/config/files"
import { registerUploadedFile } from "@/lib/files/actions"
import type { FileData } from "@/lib/files/actions"

export type UploadStatus =
  | "waiting"
  | "uploading"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled"

export interface UploadItem {
  id: string
  file: File
  name: string
  size: number
  status: UploadStatus
  progress: number
  uploadedBytes: number
  speed: number
  estimatedTimeRemaining: number | null
  error?: string
  xhr?: XMLHttpRequest
  result?: FileData
}

interface SignedParams {
  cloudName: string
  apiKey: string
  signature: string
  timestamp: number
  folder: string
  publicId: string
  resourceType: string
}

function validateFile(file: File): string | null {
  if (file.size === 0) return "File is empty"

  const ext = "." + file.name.split(".").pop()?.toLowerCase()
  if ((DANGEROUS_EXTENSIONS as readonly string[]).includes(ext)) {
    return `File type not allowed: ${ext}`
  }

  if (!(ALLOWED_MIME_TYPES as readonly string[]).includes(file.type)) {
    const expectedMime = EXTENSION_MIME_MAP[ext]
    if (expectedMime) {
      return `File type not allowed: ${file.type}. Expected ${expectedMime}`
    }
    return `File type not allowed: ${file.type}`
  }

  if (file.size > FILE_CONFIG.maxUploadSize) {
    return `File must be less than ${Math.round(FILE_CONFIG.maxUploadSize / (1024 * 1024))}MB`
  }

  return null
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatSpeed(bytesPerSecond: number): string {
  if (bytesPerSecond < 1024 * 1024) {
    return `${(bytesPerSecond / 1024).toFixed(0)} KB/s`
  }
  return `${(bytesPerSecond / (1024 * 1024)).toFixed(1)} MB/s`
}

function formatTimeRemaining(seconds: number): string {
  if (seconds < 60) return `${Math.ceil(seconds)}s remaining`
  const mins = Math.floor(seconds / 60)
  const secs = Math.ceil(seconds % 60)
  return `${mins}m ${secs}s remaining`
}

async function getSignedParams(
  filename: string,
  folder: string,
  mimeType: string
): Promise<SignedParams> {
  const response = await fetch("/api/upload/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename, folder, mimeType }),
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.error || "Failed to get upload signature")
  }

  return response.json()
}

function uploadToCloudinaryDirect(
  file: File,
  signedParams: SignedParams,
  onProgress: (progress: number, uploadedBytes: number, speed: number, eta: number | null) => void,
  signal: AbortSignal
): { xhr: XMLHttpRequest; promise: Promise<{ url: string; publicId: string; format: string; resourceType: string }> } {
  const xhr = new XMLHttpRequest()
  const formData = new FormData()

  formData.append("file", file)
  formData.append("api_key", signedParams.apiKey)
  formData.append("timestamp", String(signedParams.timestamp))
  formData.append("folder", signedParams.folder)
  formData.append("public_id", signedParams.publicId)
  formData.append("signature", signedParams.signature)

  const uploadUrl = `https://api.cloudinary.com/v1_1/${signedParams.cloudName}/${signedParams.resourceType}/upload`

  let lastLoaded = 0
  let lastTime = Date.now()

  const promise = new Promise<{ url: string; publicId: string; format: string; resourceType: string }>((resolve, reject) => {
    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const now = Date.now()
        const timeDelta = (now - lastTime) / 1000
        const bytesDelta = e.loaded - lastLoaded

        let speed = 0
        let eta: number | null = null

        if (timeDelta > 0.1) {
          speed = bytesDelta / timeDelta
          const remaining = e.total - e.loaded
          eta = speed > 0 ? remaining / speed : null
          lastLoaded = e.loaded
          lastTime = now
        }

        const progress = Math.round((e.loaded / e.total) * 100)
        onProgress(progress, e.loaded, speed, eta)
      }
    })

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText)
          resolve({
            url: data.secure_url,
            publicId: data.public_id,
            format: data.format,
            resourceType: data.resource_type,
          })
        } catch {
          reject(new Error("Invalid response from Cloudinary"))
        }
      } else {
        try {
          const data = JSON.parse(xhr.responseText)
          reject(new Error(data.error?.message || `Upload failed (${xhr.status})`))
        } catch {
          reject(new Error(`Upload failed (${xhr.status})`))
        }
      }
    })

    xhr.addEventListener("error", () => {
      reject(new Error("Network error during upload"))
    })

    xhr.addEventListener("abort", () => {
      reject(new Error("Upload cancelled"))
    })

    signal.addEventListener("abort", () => {
      xhr.abort()
    })

    xhr.open("POST", uploadUrl)
    xhr.send(formData)
  })

  return { xhr, promise }
}

export function useUpload({
  folder = "general",
  onUploadComplete,
}: {
  folder?: string
  onUploadComplete?: (file: FileData) => void
}) {
  const [items, setItems] = useState<UploadItem[]>([])
  const itemsRef = useRef(items)

  const updateItem = useCallback((id: string, updates: Partial<UploadItem>) => {
    setItems((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      itemsRef.current = next
      return next
    })
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id)
      itemsRef.current = next
      return next
    })
  }, [])

  const startSingleUpload = useCallback(
    async (file: File, itemId: string) => {
      const validationError = validateFile(file)
      if (validationError) {
        updateItem(itemId, { status: "failed", error: validationError })
        return
      }

      updateItem(itemId, { status: "uploading" })

      const abortController = new AbortController()

      try {
        const signedParams = await getSignedParams(file.name, folder, file.type)

        updateItem(itemId, { status: "uploading" })

        const { xhr, promise: cloudPromise } = uploadToCloudinaryDirect(
          file,
          signedParams,
          (progress, uploadedBytes, speed, eta) => {
            updateItem(itemId, {
              progress,
              uploadedBytes,
              speed,
              estimatedTimeRemaining: eta,
            })
          },
          abortController.signal
        )

        updateItem(itemId, { xhr })

        const cloudResult = await cloudPromise

        updateItem(itemId, { status: "processing", progress: 100 })

        const result = await registerUploadedFile({
          name: file.name,
          url: cloudResult.url,
          publicId: cloudResult.publicId,
          resourceType: cloudResult.resourceType,
          format: cloudResult.format,
          mimeType: file.type,
          size: file.size,
          folder,
        })

        if (!result.success) {
          throw new Error(result.error)
        }

        updateItem(itemId, {
          status: "completed",
          progress: 100,
          result: result.data,
        })

        onUploadComplete?.(result.data)

        setTimeout(() => removeItem(itemId), 3000)
      } catch (error) {
        if (error instanceof Error && error.message === "Upload cancelled") {
          return
        }
        const message =
          error instanceof Error ? error.message : "Upload failed"
        updateItem(itemId, { status: "failed", error: message })
      }
    },
    [folder, onUploadComplete, updateItem, removeItem]
  )

  const cancelUpload = useCallback((id: string) => {
    const item = itemsRef.current.find((i) => i.id === id)
    if (item?.xhr) {
      item.xhr.abort()
    }
    updateItem(id, { status: "cancelled", xhr: undefined })
  }, [updateItem])

  const retryUpload = useCallback(
    async (id: string) => {
      const item = itemsRef.current.find((i) => i.id === id)
      if (!item) return

      updateItem(id, {
        status: "waiting",
        progress: 0,
        uploadedBytes: 0,
        speed: 0,
        estimatedTimeRemaining: null,
        error: undefined,
      })

      await startSingleUpload(item.file, id)
    },
    [updateItem, startSingleUpload]
  )

  const addFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files)
      const newItems: UploadItem[] = fileArray.map((file) => ({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
        file,
        name: file.name,
        size: file.size,
        status: "waiting" as UploadStatus,
        progress: 0,
        uploadedBytes: 0,
        speed: 0,
        estimatedTimeRemaining: null,
      }))

      setItems((prev) => {
        const next = [...prev, ...newItems]
        itemsRef.current = next
        return next
      })

      for (const item of newItems) {
        await startSingleUpload(item.file, item.id)
      }
    },
    [startSingleUpload]
  )

  const clearCompleted = useCallback(() => {
    setItems((prev) => prev.filter((item) => item.status !== "completed"))
  }, [])

  return {
    items,
    addFiles,
    cancelUpload,
    retryUpload,
    removeItem,
    clearCompleted,
    formatBytes,
    formatSpeed,
    formatTimeRemaining,
  }
}
