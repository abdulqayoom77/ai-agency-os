import { describe, it, expect } from "vitest"
import {
  AIProvider,
  Message,
  ChatOptions,
  ChatResponse,
  ChatChunk,
} from "../src/lib/ai/provider"

describe("AIProvider Interface", () => {
  it("should define correct type for Message role", () => {
    const validRoles: Message["role"][] = ["system", "user", "assistant"]
    expect(validRoles).toHaveLength(3)
  })

  it("should define ChatOptions with optional fields", () => {
    const options: ChatOptions = {
      model: "test-model",
      temperature: 0.7,
      maxOutputTokens: 1000,
      systemPrompt: "You are a helpful assistant",
    }
    expect(options.model).toBe("test-model")
    expect(options.temperature).toBe(0.7)
  })

  it("should define ChatResponse with required fields", () => {
    const response: ChatResponse = {
      text: "Hello",
      tokensUsed: 10,
      model: "test-model",
    }
    expect(response.text).toBe("Hello")
    expect(response.tokensUsed).toBe(10)
  })

  it("should define ChatChunk with text field", () => {
    const chunk: ChatChunk = {
      text: "Hello",
    }
    expect(chunk.text).toBe("Hello")
  })

  it("should allow implementing AIProvider interface", () => {
    class MockProvider implements AIProvider {
      readonly name = "mock"

      async chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse> {
        return {
          text: "mock response",
          tokensUsed: 5,
          model: options?.model ?? "mock-model",
        }
      }

      async *stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk> {
        yield { text: "mock" }
        yield { text: " stream" }
      }

      async isAvailable(): Promise<boolean> {
        return true
      }
    }

    const provider = new MockProvider()
    expect(provider.name).toBe("mock")
  })
})
