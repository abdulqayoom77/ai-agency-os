import { AIProvider, Message, ChatOptions, ChatResponse, ChatChunk } from "./provider"
import { GroqProvider, GROQ_MODELS, GroqModelTier } from "./groq"

export type WorkflowType =
  | "task_breakdown"
  | "summarization"
  | "drafting"
  | "insights"
  | "general"

export type ModelTier = "fast" | "balanced" | "premium"

interface RoutingRule {
  workflow: WorkflowType
  tier: ModelTier
  reason: string
}

const ROUTING_RULES: Record<WorkflowType, RoutingRule> = {
  task_breakdown: {
    workflow: "task_breakdown",
    tier: "balanced",
    reason: "Complex reasoning requires balanced model",
  },
  summarization: {
    workflow: "summarization",
    tier: "fast",
    reason: "Summarization is straightforward, fast model sufficient",
  },
  drafting: {
    workflow: "drafting",
    tier: "balanced",
    reason: "Content generation benefits from balanced model",
  },
  insights: {
    workflow: "insights",
    tier: "fast",
    reason: "Insights are analytical, fast model sufficient",
  },
  general: {
    workflow: "general",
    tier: "fast",
    reason: "General tasks use fast model by default",
  },
}

export class ModelRouter {
  private providers: Map<string, AIProvider> = new Map()
  private groqProvider: GroqProvider

  constructor() {
    this.groqProvider = new GroqProvider()
    this.providers.set("groq", this.groqProvider)
  }

  getProvider(name: string): AIProvider | undefined {
    return this.providers.get(name)
  }

  registerProvider(provider: AIProvider): void {
    this.providers.set(provider.name, provider)
  }

  getRoutingRule(workflow: WorkflowType): RoutingRule {
    return ROUTING_RULES[workflow]
  }

  resolveModel(tier: ModelTier): { provider: string; model: string } {
    switch (tier) {
      case "fast":
        return { provider: "groq", model: GROQ_MODELS.fast }
      case "balanced":
        return { provider: "groq", model: GROQ_MODELS.balanced }
      case "premium":
        return { provider: "groq", model: GROQ_MODELS.fast }
      default:
        return { provider: "groq", model: GROQ_MODELS.fast }
    }
  }

  async route(
    workflow: WorkflowType,
    messages: Message[],
    options?: ChatOptions
  ): Promise<ChatResponse> {
    const rule = ROUTING_RULES[workflow]
    const { provider: providerName, model } = this.resolveModel(rule.tier)

    const provider = this.providers.get(providerName)
    if (!provider) {
      throw new Error(`Provider ${providerName} not registered`)
    }

    const isAvailable = await provider.isAvailable()
    if (!isAvailable) {
      const fallback = this.providers.get("groq")
      if (!fallback) {
        throw new Error("No available providers")
      }
      return fallback.chat(messages, { ...options, model: GROQ_MODELS.fast })
    }

    return provider.chat(messages, { ...options, model })
  }

  async *routeStream(
    workflow: WorkflowType,
    messages: Message[],
    options?: ChatOptions
  ): AsyncIterable<ChatChunk> {
    const rule = ROUTING_RULES[workflow]
    const { provider: providerName, model } = this.resolveModel(rule.tier)

    const provider = this.providers.get(providerName)
    if (!provider) {
      throw new Error(`Provider ${providerName} not registered`)
    }

    const isAvailable = await provider.isAvailable()
    if (!isAvailable) {
      const fallback = this.providers.get("groq")
      if (!fallback) {
        throw new Error("No available providers")
      }
      yield* fallback.stream(messages, { ...options, model: GROQ_MODELS.fast })
      return
    }

    yield* provider.stream(messages, { ...options, model })
  }
}

export const modelRouter = new ModelRouter()
