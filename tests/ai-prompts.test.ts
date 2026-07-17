import { describe, it, expect } from "vitest"
import {
  getPromptTemplate,
  buildMessages,
  WorkflowType,
} from "../src/lib/ai/prompts"

describe("Prompt Templates", () => {
  const workflows: WorkflowType[] = [
    "task_breakdown",
    "summarization",
    "drafting",
    "insights",
    "general",
  ]

  describe("getPromptTemplate", () => {
    it("should return template for each workflow type", () => {
      for (const workflow of workflows) {
        const template = getPromptTemplate(workflow)
        expect(template).toBeDefined()
        expect(template.system).toBeDefined()
        expect(typeof template.system).toBe("string")
        expect(typeof template.user).toBe("function")
      }
    })

    it("should return task_breakdown template with project manager role", () => {
      const template = getPromptTemplate("task_breakdown")
      expect(template.system).toContain("project manager")
      expect(template.system).toContain("milestones")
    })

    it("should return summarization template with summarizer role", () => {
      const template = getPromptTemplate("summarization")
      expect(template.system).toContain("summarizer")
    })

    it("should return drafting template with writer role", () => {
      const template = getPromptTemplate("drafting")
      expect(template.system).toContain("writer")
    })

    it("should return insights template with analyst role", () => {
      const template = getPromptTemplate("insights")
      expect(template.system).toContain("analyst")
    })
  })

  describe("buildMessages", () => {
    it("should build messages for task_breakdown", () => {
      const messages = buildMessages(
        "task_breakdown",
        "Client: Acme Corp",
        "Build a website"
      )

      expect(messages.systemPrompt).toBeDefined()
      expect(messages.userMessage).toContain("Client: Acme Corp")
      expect(messages.userMessage).toContain("Build a website")
    })

    it("should build messages for summarization", () => {
      const messages = buildMessages(
        "summarization",
        "Project: Website",
        "Summarize these notes"
      )

      expect(messages.systemPrompt).toBeDefined()
      expect(messages.userMessage).toContain("Project: Website")
      expect(messages.userMessage).toContain("Summarize these notes")
    })

    it("should build messages for drafting", () => {
      const messages = buildMessages(
        "drafting",
        "Client: Acme Corp",
        "Draft an email"
      )

      expect(messages.systemPrompt).toBeDefined()
      expect(messages.userMessage).toContain("Client: Acme Corp")
      expect(messages.userMessage).toContain("Draft an email")
    })

    it("should build messages for insights", () => {
      const messages = buildMessages(
        "insights",
        "All Tasks: 10 total",
        ""
      )

      expect(messages.systemPrompt).toBeDefined()
      expect(messages.userMessage).toContain("All Tasks: 10 total")
    })

    it("should build messages for general", () => {
      const messages = buildMessages(
        "general",
        "",
        "What is the capital of France?"
      )

      expect(messages.systemPrompt).toBeDefined()
      expect(messages.userMessage).toBe("What is the capital of France?")
    })
  })
})
