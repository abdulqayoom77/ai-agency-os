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
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { KanbanColumn } from "@/components/tasks/kanban-column"
import { KanbanCardOverlay } from "@/components/tasks/kanban-card"
import { TaskForm } from "@/components/tasks/task-form"
import { TaskStats } from "@/components/tasks/task-stats"
import { TaskPriorityFilter, type PriorityFilterValue } from "@/components/tasks/task-priority-filter"
import { updateTaskStatus, deleteTask } from "@/lib/tasks/actions"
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
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilterValue>("ALL")
  const [showForm, setShowForm] = useState(false)
  const [activeTask, setActiveTask] = useState<TaskData | null>(null)
  const [overColumn, setOverColumn] = useState<string | null>(null)
  const [editingTask, setEditingTask] = useState<TaskData | null>(null)
  const [deletingTask, setDeletingTask] = useState<TaskData | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor)
  )

  const filtered = useMemo(() => {
    let result = tasks
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.project?.name?.toLowerCase().includes(q)
      )
    }
    if (priorityFilter !== "ALL") {
      result = result.filter((t) => t.priority === priorityFilter)
    }
    return result
  }, [tasks, search, priorityFilter])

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

    if (columns.includes(over.id as TaskStatusType)) {
      setOverColumn(over.id as string)
    } else {
      const overTask = tasks.find((t) => t.id === over.id)
      if (overTask) setOverColumn(overTask.status)
    }
  }, [tasks])

  const handleDragEnd = useCallback(async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)
    setOverColumn(null)

    if (!over) return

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

    const previousTasks = tasks
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: targetStatus } : t
      )
    )

    const result = await updateTaskStatus(taskId, targetStatus)

    if (!result.success) {
      setTasks(previousTasks)
      toast.error("Failed to move task", {
        description: result.error,
      })
    } else {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, status: targetStatus } : t
        )
      )
    }
  }, [tasks])

  async function handleDelete() {
    if (!deletingTask) return
    setIsDeleting(true)
    const result = await deleteTask(deletingTask.id)
    setIsDeleting(false)

    if (result.success) {
      setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id))
      toast.success("Task deleted")
      setDeletingTask(null)
    } else {
      toast.error(result.error)
    }
  }

  function handleEditSave() {
    setEditingTask(null)
    toast.success("Task updated")
  }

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
      <TaskStats tasks={tasks} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TaskPriorityFilter value={priorityFilter} onChange={setPriorityFilter} />
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              placeholder="Filter tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              aria-label="Filter tasks"
            />
          </div>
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
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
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

      <Dialog open={!!editingTask} onOpenChange={(open) => !open && setEditingTask(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          {editingTask && (
            <TaskForm
              task={editingTask}
              projects={projects}
              onClose={handleEditSave}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deletingTask}
        onOpenChange={(open) => !open && setDeletingTask(null)}
        onConfirm={handleDelete}
        title="Delete task"
        description={`Are you sure you want to delete "${deletingTask?.title}"? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />
    </div>
  )
}

export { KanbanBoard }
