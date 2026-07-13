"use client"

import { useMemo, useState } from "react"
import {
  SearchIcon,
  PlusIcon,
  ListTodoIcon,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { KanbanColumn } from "@/components/tasks/kanban-column"
import { TaskForm } from "@/components/tasks/task-form"
import type { TaskStatus as TaskStatusType, TaskData } from "@/lib/validations/task"

type ProjectOption = { id: string; name: string }

const columns: TaskStatusType[] = ["TODO", "IN_PROGRESS", "REVIEW", "DONE"]

function KanbanBoard({
  tasks,
  projects,
}: {
  tasks: TaskData[]
  projects: ProjectOption[]
}) {
  const [search, setSearch] = useState("")
  const [showForm, setShowForm] = useState(false)

  const filtered = useMemo(() => {
    if (!search) return tasks
    const q = search.toLowerCase()
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.project?.name?.toLowerCase().includes(q)
    )
  }, [tasks, search])

  const grouped = useMemo(() => {
    const map: Record<TaskStatusType, TaskData[]> = {
      TODO: [],
      IN_PROGRESS: [],
      REVIEW: [],
      DONE: [],
    }
    for (const task of filtered) {
      map[task.status].push(task)
    }
    return map
  }, [filtered])

  const stats = useMemo(() => {
    const open = tasks.filter(
      (t) => t.status !== "DONE"
    ).length
    return { total: tasks.length, open }
  }, [tasks])

  if (tasks.length === 0) {
    return (
      <>
        <EmptyState
          icon={ListTodoIcon}
          title="No tasks yet"
          description="Create your first task to start tracking work across projects."
          action={
            <Button onClick={() => setShowForm(true)}>
              <PlusIcon className="size-4" />
              New Task
            </Button>
          }
        />
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Task</DialogTitle>
            </DialogHeader>
            <TaskForm projects={projects} onClose={() => setShowForm(false)} />
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-foreground">{stats.total}</span>
          <span className="text-muted-foreground/60">tasks</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-blue-600 dark:text-blue-400">{stats.open}</span>
          <span className="text-muted-foreground/60">open</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/50" />
          <Input
            placeholder="Filter tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Filter tasks"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={() => setShowForm(true)}>
            <PlusIcon className="size-4" />
            New Task
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {columns.map((status) => (
          <KanbanColumn key={status} status={status} tasks={grouped[status]} />
        ))}
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Task</DialogTitle>
          </DialogHeader>
          <TaskForm projects={projects} onClose={() => setShowForm(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { KanbanBoard }
