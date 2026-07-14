"use client"

import { useMemo, useState, useCallback } from "react"
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core"
import {
  SearchIcon,
  PlusIcon,
  ListTodoIcon,
} from "lucide-react"
import { toast } from "sonner"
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
import { KanbanCardOverlay } from "@/components/tasks/kanban-card"
import { TaskForm } from "@/components/tasks/task-form"
import { updateTaskStatus } from "@/lib/tasks/actions"
import type { TaskStatus as TaskStatusType, TaskData } from "@/lib/validations/task"

type ProjectOption = { id: string; name: string }

const columns: TaskStatusType[] = ["TODO", "IN_PROGRESS", "REVIEW", "DONE"]

function KanbanBoard({
  tasks: initialTasks,
  projects,
}: {
  tasks: TaskData[]
  projects: ProjectOption[]
}) {
  const [tasks, setTasks] = useState<TaskData[]>(initialTasks)
  const [search, setSearch] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [activeTask, setActiveTask] = useState<TaskData | null>(null)
  const [overColumn, setOverColumn] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor)
  )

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
    const open = tasks.filter((t) => t.status !== "DONE").length
    return { total: tasks.length, open }
  }, [tasks])

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event
    const task = (active.data.current?.task as TaskData) ?? tasks.find((t) => t.id === active.id)
    if (task) setActiveTask(task)
  }, [tasks])

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { over } = event
    if (!over) {
      setOverColumn(null)
      return
    }

    // over.id is either a TaskStatus (column) or a task ID
    if (columns.includes(over.id as TaskStatusType)) {
      setOverColumn(over.id as string)
    } else {
      // Find which column this task belongs to
      const overTask = tasks.find((t) => t.id === over.id)
      if (overTask) setOverColumn(overTask.status)
    }
  }, [tasks])

  const handleDragEnd = useCallback(async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)
    setOverColumn(null)

    if (!over) return

    // Determine target column
    let targetStatus: TaskStatusType
    if (columns.includes(over.id as TaskStatusType)) {
      targetStatus = over.id as TaskStatusType
    } else {
      const overTask = tasks.find((t) => t.id === over.id)
      if (!overTask) return
      targetStatus = overTask.status
    }

    const taskId = active.id as string
    const task = tasks.find((t) => t.id === taskId)
    if (!task || task.status === targetStatus) return

    // Optimistic update
    const previousTasks = tasks
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: targetStatus } : t
      )
    )

    // Server action
    const result = await updateTaskStatus(taskId, targetStatus)

    if (!result.success) {
      // Revert on failure
      setTasks(previousTasks)
      toast.error("Failed to move task", {
        description: result.error,
      })
    } else {
      // Sync with server response
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, status: targetStatus } : t
        )
      )
    }
  }, [tasks])

  if (initialTasks.length === 0) {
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
          <span className="text-muted-foreground/80">tasks</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-blue-600 dark:text-blue-400">{stats.open}</span>
          <span className="text-muted-foreground/80">open</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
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

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Kanban board">
          {columns.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              tasks={grouped[status]}
              isOver={overColumn === status}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={null}>
          {activeTask ? <KanbanCardOverlay task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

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
