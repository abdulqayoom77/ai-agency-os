import type { TaskStatus, TaskData } from "@/lib/validations/task"

export function isOverdue(task: TaskData): boolean {
  if (!task.dueDate || task.status === "DONE") return false
  return new Date(task.dueDate) < new Date()
}

export function getDaysOverdue(dueDate: Date | string, now: Date): number {
  return Math.ceil((now.getTime() - new Date(dueDate).getTime()) / (1000 * 60 * 60 * 24))
}

export const STATUS_BUTTON_STYLES: Record<TaskStatus, string> = {
  TODO: "border-zinc-400 text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900",
  IN_PROGRESS: "border-blue-500 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950",
  REVIEW: "border-amber-500 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950",
  DONE: "border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950",
}

export const STATUS_BUTTON_ACTIVE_STYLES: Record<TaskStatus, string> = {
  TODO: "bg-zinc-500 text-white border-zinc-500",
  IN_PROGRESS: "bg-blue-500 text-white border-blue-500",
  REVIEW: "bg-amber-500 text-white border-amber-500",
  DONE: "bg-emerald-500 text-white border-emerald-500",
}
