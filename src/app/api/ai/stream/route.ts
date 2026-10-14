import { NextResponse } from "next/server"
import { getOrganizationId } from "@/lib/auth/helpers"
import { modelRouter, WorkflowType } from "@/lib/ai/router"
import { assembleContext, WorkspaceContext } from "@/lib/ai/context-engine"
import { buildMessages } from "@/lib/ai/prompts"
import { prisma } from "@/lib/db/prisma"
import { isDemoRequest } from "@/lib/demo/guard"

export const runtime = "nodejs"
export const maxDuration = 30

interface StreamRequest {
  workflow: WorkflowType
  input: string
  context: WorkspaceContext
}

export async function POST(request: Request) {
  let organizationId: string
  try {
    organizationId = await getOrganizationId()
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // AI calls cost money: the shared demo account can't trigger them.
  if (await isDemoRequest()) {
    return NextResponse.json(
      { error: "AI features are turned off in the demo. Create a free account to use them." },
      { status: 403 }
    )
  }

  try {
    let body: StreamRequest
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
    }
    const { workflow, input } = body
    let context = body.context

    if (!workflow || !input) {
      return NextResponse.json(
        { error: "workflow and input are required" },
        { status: 400 }
      )
    }

    const validWorkflows: WorkflowType[] = [
      "task_breakdown",
      "summarization",
      "drafting",
      "insights",
      "general",
    ]

    if (!validWorkflows.includes(workflow)) {
      return NextResponse.json(
        { error: `Invalid workflow. Must be one of: ${validWorkflows.join(", ")}` },
        { status: 400 }
      )
    }

    if (workflow === "insights") {
      context = await loadInsightsContext(organizationId)
    }

    const assembledContext = assembleContext(workflow, context || {})
    const { systemPrompt, userMessage } = buildMessages(
      workflow,
      assembledContext,
      input
    )

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const messages = [{ role: "user" as const, content: userMessage }]

          for await (const chunk of modelRouter.routeStream(workflow, messages, {
            systemPrompt,
            temperature: 0.7,
            maxOutputTokens: 4096,
          })) {
            const data = JSON.stringify(chunk)
            controller.enqueue(encoder.encode(`data: ${data}\n\n`))
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
          controller.close()
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Streaming error"
          const data = JSON.stringify({ error: errorMessage })
          controller.enqueue(encoder.encode(`data: ${data}\n\n`))
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Organization-Id": organizationId,
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

// Insights data is loaded server-side, scoped to the caller's organization,
// rather than trusting client-supplied context.
async function loadInsightsContext(
  organizationId: string
): Promise<WorkspaceContext> {
  const where = { organizationId, deletedAt: null }
  const [tasks, projects, clients] = await Promise.all([
    prisma.task.findMany({
      where,
      take: 100,
      orderBy: { createdAt: "desc" },
      select: { id: true, title: true, status: true, priority: true, dueDate: true },
    }),
    prisma.project.findMany({
      where,
      take: 50,
      select: { id: true, name: true, status: true },
    }),
    prisma.client.findMany({
      where,
      take: 50,
      select: { id: true, name: true, status: true },
    }),
  ])

  return {
    allTasks: tasks.map((t) => ({
      id: t.id,
      title: t.title,
      status: t.status,
      priority: t.priority,
      dueDate: t.dueDate?.toISOString().slice(0, 10),
    })),
    allProjects: projects,
    allClients: clients,
  }
}
