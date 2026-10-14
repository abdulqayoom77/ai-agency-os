import { describe, it, expect } from "vitest"
import { assembleContext, WorkspaceContext } from "../src/lib/ai/context-engine"

describe("Context Engine", () => {
  const mockContext: WorkspaceContext = {
    client: {
      id: "client-1",
      name: "Acme Corp",
      email: "contact@acme.com",
      company: "Acme Industries",
      status: "ACTIVE",
    },
    project: {
      id: "project-1",
      name: "Website Redesign",
      description: "Complete redesign of corporate website",
      status: "ACTIVE",
    },
    tasks: [
      {
        id: "task-1",
        title: "Design mockups",
        description: "Create wireframes and mockups",
        status: "IN_PROGRESS",
        priority: "HIGH",
        dueDate: "2024-02-01",
      },
      {
        id: "task-2",
        title: "Develop frontend",
        description: "Implement React components",
        status: "TODO",
        priority: "HIGH",
      },
    ],
    notes: [
      {
        id: "note-1",
        title: "Meeting Notes",
        content: "Discussed project scope and timeline",
        createdAt: "2024-01-15",
      },
    ],
    knowledgeBase: [
      {
        id: "kb-1",
        title: "Brand Guidelines",
        content: "Use blue color scheme, modern typography",
      },
    ],
  }

  describe("task_breakdown context", () => {
    it("should include client information", () => {
      const context = assembleContext("task_breakdown", mockContext)
      expect(context).toContain("Acme Corp")
      expect(context).toContain("Acme Industries")
    })

    it("should include project information", () => {
      const context = assembleContext("task_breakdown", mockContext)
      expect(context).toContain("Website Redesign")
      expect(context).toContain("Complete redesign")
    })

    it("should include existing tasks", () => {
      const context = assembleContext("task_breakdown", mockContext)
      expect(context).toContain("Design mockups")
      expect(context).toContain("Develop frontend")
    })

    it("should include knowledge base items", () => {
      const context = assembleContext("task_breakdown", mockContext)
      expect(context).toContain("Brand Guidelines")
    })
  })

  describe("summarization context", () => {
    it("should include project status", () => {
      const context = assembleContext("summarization", mockContext)
      expect(context).toContain("Website Redesign")
      expect(context).toContain("ACTIVE")
    })

    it("should include notes sorted by recency", () => {
      const context = assembleContext("summarization", mockContext)
      expect(context).toContain("Meeting Notes")
    })

    it("should include task status", () => {
      const context = assembleContext("summarization", mockContext)
      expect(context).toContain("Tasks Status:")
      expect(context).toContain("Design mockups: IN_PROGRESS")
    })
  })

  describe("drafting context", () => {
    it("should include client details", () => {
      const context = assembleContext("drafting", mockContext)
      expect(context).toContain("Acme Corp")
      expect(context).toContain("contact@acme.com")
    })

    it("should include project description", () => {
      const context = assembleContext("drafting", mockContext)
      expect(context).toContain("Website Redesign")
    })

    it("should include knowledge base for style guidance", () => {
      const context = assembleContext("drafting", mockContext)
      expect(context).toContain("Brand Guidelines")
    })
  })

  describe("insights context", () => {
    const insightsContext: WorkspaceContext = {
      allClients: [
        { id: "c1", name: "Client A", status: "ACTIVE" },
        { id: "c2", name: "Client B", status: "INACTIVE" },
      ],
      allProjects: [
        { id: "p1", name: "Project A", status: "ACTIVE" },
        { id: "p2", name: "Project B", status: "COMPLETED" },
      ],
      allTasks: [
        {
          id: "t1",
          title: "Task A",
          status: "TODO",
          priority: "HIGH",
          dueDate: "2024-01-01",
        },
        {
          id: "t2",
          title: "Task B",
          status: "IN_PROGRESS",
          priority: "MEDIUM",
        },
      ],
    }

    it("should include all clients", () => {
      const context = assembleContext("insights", insightsContext)
      expect(context).toContain("All Clients")
      expect(context).toContain("Client A")
      expect(context).toContain("Client B")
    })

    it("should include all projects", () => {
      const context = assembleContext("insights", insightsContext)
      expect(context).toContain("All Projects")
      expect(context).toContain("Project A")
      expect(context).toContain("Project B")
    })

    it("should include all tasks with due dates", () => {
      const context = assembleContext("insights", insightsContext)
      expect(context).toContain("All Tasks")
      expect(context).toContain("Task A")
      expect(context).toContain("Due: 2024-01-01")
    })
  })

  describe("general context", () => {
    it("should include basic client and project info", () => {
      const context = assembleContext("general", mockContext)
      expect(context).toContain("Acme Corp")
      expect(context).toContain("Website Redesign")
    })
  })

  describe("token budget", () => {
    it("should handle empty context gracefully", () => {
      const context = assembleContext("task_breakdown", {})
      expect(typeof context).toBe("string")
    })

    it("should truncate long content to stay within token budget", () => {
      const longContext: WorkspaceContext = {
        notes: Array.from({ length: 100 }, (_, i) => ({
          id: `note-${i}`,
          title: `Note ${i}`,
          content: "Lorem ipsum ".repeat(1000),
          createdAt: new Date().toISOString(),
        })),
      }

      const context = assembleContext("summarization", longContext)
      expect(context.length).toBeLessThan(16000)
    })
  })
})
