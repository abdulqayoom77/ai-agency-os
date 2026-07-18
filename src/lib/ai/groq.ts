import { createOpenAI } from "@ai-sdk/openai"
import { streamText } from "ai"
import {
  AIProvider,
  Message,
  ChatOptions,
  ChatResponse,
  ChatChunk,
} from "./provider"

export const GROQ_MODELS = {
  fast: "llama-3.1-8b-instant",
  balanced: "llama-3.3-70b-versatile",
} as const

export type GroqModelTier = keyof typeof GROQ_MODELS

export class GroqProvider implements AIProvider {
  readonly name = "groq"

  getClient() {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      throw new Error("GROQ_API_KEY environment variable is not set")
    }

    return createOpenAI({
      baseURL: "https://api.groq.com/openai/v1",
      apiKey,
    })
  }

  async isAvailable(): Promise<boolean> {
    try {
      const apiKey = process.env.GROQ_API_KEY
      if (!apiKey) return false

      const response = await fetch("https://api.groq.com/openai/v1/models", {
        headers: { Authorization: `Bearer ${apiKey}` },
      })
      return response.ok
    } catch {
      return false
    }
  }

  async chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse> {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      throw new Error("GROQ_API_KEY environment variable is not set")
    }

    const model = options?.model ?? GROQ_MODELS.fast

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        max_tokens: options?.maxOutputTokens ?? 4096,
        temperature: options?.temperature ?? 0.7,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Groq API error: ${error}`)
    }

    const data = await response.json()
    return {
      text: data.choices[0]?.message?.content ?? "",
      tokensUsed: data.usage?.total_tokens ?? 0,
      model,
    }
  }

  async *stream(
    messages: Message[],
    options?: ChatOptions
  ): AsyncIterable<ChatChunk> {
    const groq = this.getClient()
    const model = options?.model ?? GROQ_MODELS.fast

    const allMessages = [
      ...(options?.systemPrompt
        ? [{ role: "system" as const, content: options.systemPrompt }]
        : []),
      ...messages,
    ]

    const result = streamText({
      model: groq(model),
      messages: allMessages,
      maxOutputTokens: options?.maxOutputTokens ?? 4096,
      temperature: options?.temperature ?? 0.7,
    })

    for await (const chunk of result.textStream) {
      yield { text: chunk }
    }
  }
}

const groqProvider = new GroqProvider()

export async function executePromptStreaming(
  prompt: string,
  model?: string
): Promise<ReturnType<typeof streamText>> {
  const groq = groqProvider.getClient()

  const result = streamText({
    model: groq(model ?? GROQ_MODELS.fast),
    prompt,
    maxOutputTokens: 4096,
    temperature: 0.7,
  })

  return result
}

export async function executePromptSync(
  prompt: string,
  model?: string
): Promise<{ text: string; tokensUsed: number }> {
  const response = await groqProvider.chat(
    [{ role: "user", content: prompt }],
    { model, maxOutputTokens: 4096, temperature: 0.7 }
  )

  return { text: response.text, tokensUsed: response.tokensUsed }
}

export { groqProvider }
