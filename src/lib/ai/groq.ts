import { createOpenAI } from "@ai-sdk/openai"
import { streamText } from "ai"
import { DEFAULT_MODEL } from "@/config/prompt-templates"

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    throw new Error("GROQ_API_KEY environment variable is not set")
  }

  return createOpenAI({
    baseURL: "https://api.groq.com/openai/v1",
    apiKey,
  })
}

export async function executePromptStreaming(
  prompt: string,
  model?: string
): Promise<ReturnType<typeof streamText>> {
  const groq = getGroqClient()

  const result = streamText({
    model: groq(model ?? DEFAULT_MODEL),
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
  const modelId = model ?? DEFAULT_MODEL

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: modelId,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 4096,
      temperature: 0.7,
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
  }
}
