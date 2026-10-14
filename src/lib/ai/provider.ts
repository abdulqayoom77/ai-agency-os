export interface Message {
  role: "system" | "user" | "assistant"
  content: string
}

export interface ChatOptions {
  model?: string
  temperature?: number
  maxOutputTokens?: number
  systemPrompt?: string
}

export interface ChatResponse {
  text: string
  tokensUsed: number
  model: string
}

export interface ChatChunk {
  text: string
  finishReason?: string
}

export interface AIProvider {
  readonly name: string

  chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse>

  stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk>

  isAvailable(): Promise<boolean>
}
