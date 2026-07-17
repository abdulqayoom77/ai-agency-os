import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/auth/helpers", () => ({
  getOrganizationId: vi.fn().mockResolvedValue("org-123"),
}))

vi.mock("@/lib/ai/router", () => ({
  modelRouter: {
    routeStream: vi.fn(),
  },
}))

vi.mock("@/lib/ai/context-engine", () => ({
  assembleContext: vi.fn().mockReturnValue("assembled context"),
}))

vi.mock("@/lib/ai/prompts", () => ({
  buildMessages: vi.fn().mockReturnValue({
    systemPrompt: "system prompt",
    userMessage: "user message",
  }),
}))

describe("POST /api/ai/stream", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("should return 400 if workflow is missing", async () => {
    const { POST } = await import("../../src/app/api/ai/stream/route")

    const request = new Request("http://localhost/api/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input: "test" }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toContain("workflow and input are required")
  })

  it("should return 400 if input is missing", async () => {
    const { POST } = await import("../../src/app/api/ai/stream/route")

    const request = new Request("http://localhost/api/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: "task_breakdown" }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toContain("workflow and input are required")
  })

  it("should return 400 for invalid workflow", async () => {
    const { POST } = await import("../../src/app/api/ai/stream/route")

    const request = new Request("http://localhost/api/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: "invalid", input: "test" }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toContain("Invalid workflow")
  })

  it("should return SSE stream for valid request", async () => {
    const { modelRouter } = await import("../../src/lib/ai/router")
    const mockStream = (async function* () {
      yield { text: "Hello " }
      yield { text: "world" }
    })()
    vi.mocked(modelRouter.routeStream).mockReturnValue(mockStream)

    const { POST } = await import("../../src/app/api/ai/stream/route")

    const request = new Request("http://localhost/api/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        workflow: "task_breakdown",
        input: "Build a website",
        context: {},
      }),
    })

    const response = await POST(request)

    expect(response.status).toBe(200)
    expect(response.headers.get("Content-Type")).toBe("text/event-stream")
    expect(response.headers.get("Cache-Control")).toBe("no-cache")
    expect(response.headers.get("X-Organization-Id")).toBe("org-123")
  })

  it("should include organization ID in response headers", async () => {
    const { modelRouter } = await import("../../src/lib/ai/router")
    const mockStream = (async function* () {
      yield { text: "test" }
    })()
    vi.mocked(modelRouter.routeStream).mockReturnValue(mockStream)

    const { POST } = await import("../../src/app/api/ai/stream/route")

    const request = new Request("http://localhost/api/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        workflow: "summarization",
        input: "Summarize this",
        context: {},
      }),
    })

    const response = await POST(request)

    expect(response.headers.get("X-Organization-Id")).toBe("org-123")
  })
})
