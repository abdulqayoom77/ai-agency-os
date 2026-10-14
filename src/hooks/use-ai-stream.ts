"use client"

import { useState, useCallback, useRef } from "react"
import { WorkflowType } from "@/lib/ai/router"
import { WorkspaceContext } from "@/lib/ai/context-engine"

export type StreamStatus = "idle" | "streaming" | "completed" | "error"

export interface StreamChunk {
  text: string
  finishReason?: string
}

interface UseAIStreamOptions {
  workflow: WorkflowType
  onComplete?: (text: string) => void
  onError?: (error: string) => void
}

interface UseAIStreamReturn {
  status: StreamStatus
  text: string
  error: string | null
  startStream: (input: string, context?: WorkspaceContext) => Promise<void>
  cancelStream: () => void
  reset: () => void
}

export function useAIStream({
  workflow,
  onComplete,
  onError,
}: UseAIStreamOptions): UseAIStreamReturn {
  const [status, setStatus] = useState<StreamStatus>("idle")
  const [text, setText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const cancelStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    setStatus("idle")
  }, [])

  const reset = useCallback(() => {
    cancelStream()
    setText("")
    setError(null)
    setStatus("idle")
  }, [cancelStream])

  const startStream = useCallback(
    async (input: string, context?: WorkspaceContext) => {
      cancelStream()
      setText("")
      setError(null)
      setStatus("streaming")

      const abortController = new AbortController()
      abortControllerRef.current = abortController

      try {
        const response = await fetch("/api/ai/stream", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ workflow, input, context: context || {} }),
          signal: abortController.signal,
        })

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || "Stream request failed")
        }

        const reader = response.body?.getReader()
        if (!reader) {
          throw new Error("No response body")
        }

        const decoder = new TextDecoder()
        let accumulatedText = ""
        let buffer = ""

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split("\n")
          buffer = lines.pop() ?? ""

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6)

              if (data === "[DONE]") {
                setStatus("completed")
                onComplete?.(accumulatedText)
                return
              }

              try {
                const parsed = JSON.parse(data)
                if (parsed.error) {
                  throw new Error(parsed.error)
                }
                if (parsed.text) {
                  accumulatedText += parsed.text
                  setText(accumulatedText)
                }
              } catch (e) {
                if (e instanceof SyntaxError) {
                  continue
                }
                throw e
              }
            }
          }
        }

        setStatus("completed")
        onComplete?.(accumulatedText)
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") {
          return
        }
        const message = e instanceof Error ? e.message : "Stream failed"
        setError(message)
        setStatus("error")
        onError?.(message)
      }
    },
    [workflow, cancelStream, onComplete, onError]
  )

  return {
    status,
    text,
    error,
    startStream,
    cancelStream,
    reset,
  }
}
