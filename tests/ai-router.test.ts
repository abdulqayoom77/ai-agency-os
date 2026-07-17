import { describe, it, expect } from "vitest"
import { ModelRouter, modelRouter, WorkflowType, ModelTier } from "../src/lib/ai/router"
import { GROQ_MODELS } from "../src/lib/ai/groq"

describe("ModelRouter", () => {
  it("should be instantiated as singleton", () => {
    expect(modelRouter).toBeInstanceOf(ModelRouter)
  })

  it("should have groq provider registered by default", () => {
    const groqProvider = modelRouter.getProvider("groq")
    expect(groqProvider).toBeDefined()
    expect(groqProvider?.name).toBe("groq")
  })

  it("should return routing rules for all workflow types", () => {
    const workflows: WorkflowType[] = [
      "task_breakdown",
      "summarization",
      "drafting",
      "insights",
      "general",
    ]

    for (const workflow of workflows) {
      const rule = modelRouter.getRoutingRule(workflow)
      expect(rule).toBeDefined()
      expect(rule.workflow).toBe(workflow)
      expect(rule.tier).toBeDefined()
      expect(rule.reason).toBeDefined()
    }
  })

  it("should route task_breakdown to balanced tier", () => {
    const rule = modelRouter.getRoutingRule("task_breakdown")
    expect(rule.tier).toBe("balanced")
  })

  it("should route summarization to fast tier", () => {
    const rule = modelRouter.getRoutingRule("summarization")
    expect(rule.tier).toBe("fast")
  })

  it("should route drafting to balanced tier", () => {
    const rule = modelRouter.getRoutingRule("drafting")
    expect(rule.tier).toBe("balanced")
  })

  it("should route insights to fast tier", () => {
    const rule = modelRouter.getRoutingRule("insights")
    expect(rule.tier).toBe("fast")
  })

  it("should route general to fast tier", () => {
    const rule = modelRouter.getRoutingRule("general")
    expect(rule.tier).toBe("fast")
  })

  it("should resolve fast tier to groq fast model", () => {
    const resolved = modelRouter.resolveModel("fast")
    expect(resolved.provider).toBe("groq")
    expect(resolved.model).toBe(GROQ_MODELS.fast)
  })

  it("should resolve balanced tier to groq balanced model", () => {
    const resolved = modelRouter.resolveModel("balanced")
    expect(resolved.provider).toBe("groq")
    expect(resolved.model).toBe(GROQ_MODELS.balanced)
  })

  it("should resolve premium tier to groq fast model (V1 fallback)", () => {
    const resolved = modelRouter.resolveModel("premium")
    expect(resolved.provider).toBe("groq")
    expect(resolved.model).toBe(GROQ_MODELS.fast)
  })

  it("should register custom providers", () => {
    const router = new ModelRouter()
    const mockProvider = {
      name: "mock-provider",
      chat: async () => ({ text: "mock", tokensUsed: 0, model: "mock" }),
      stream: async function* () {
        yield { text: "mock" }
      },
      isAvailable: async () => true,
    }

    router.registerProvider(mockProvider)
    expect(router.getProvider("mock-provider")).toBe(mockProvider)
  })
})
