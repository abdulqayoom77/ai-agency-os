import { describe, it, expect } from "vitest"
import type { StreamStatus, StreamChunk } from "../src/hooks/use-ai-stream"
import type { WorkflowType } from "../src/lib/ai/router"
import type { WorkspaceContext } from "../src/lib/ai/context-engine"

describe("useAIStream types", () => {
  it("should define valid stream statuses", () => {
    const validStatuses: StreamStatus[] = ["idle", "streaming", "completed", "error"]
    expect(validStatuses).toHaveLength(4)
  })

  it("should define StreamChunk with text field", () => {
    const chunk: StreamChunk = {
      text: "Hello",
    }
    expect(chunk.text).toBe("Hello")
  })

  it("should define StreamChunk with optional finishReason", () => {
    const chunk: StreamChunk = {
      text: "Done",
      finishReason: "stop",
    }
    expect(chunk.finishReason).toBe("stop")
  })
})

describe("useAIStream configuration", () => {
  it("should accept valid workflow types", () => {
    const workflows: WorkflowType[] = [
      "task_breakdown",
      "summarization",
      "drafting",
      "insights",
      "general",
    ]

    for (const workflow of workflows) {
      expect(workflow).toBeDefined()
    }
  })

  it("should accept workspace context", () => {
    const context: WorkspaceContext = {
      client: {
        id: "c1",
        name: "Test Client",
        status: "ACTIVE",
      },
      project: {
        id: "p1",
        name: "Test Project",
        status: "ACTIVE",
      },
    }

    expect(context.client?.name).toBe("Test Client")
    expect(context.project?.name).toBe("Test Project")
  })
})
