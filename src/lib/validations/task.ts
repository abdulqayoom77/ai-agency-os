import { z } from "zod";

export const TaskStatus = {
  TODO: "TODO",
  IN_PROGRESS: "IN_PROGRESS",
  REVIEW: "REVIEW",
  DONE: "DONE",
} as const;

export const TASK_STATUS_CONFIG = {
  TODO: { label: "To Do" },
  IN_PROGRESS: { label: "In Progress" },
  REVIEW: { label: "Review" },
  DONE: { label: "Done" },
} as const;

export const TaskPriority = {
  URGENT: "URGENT",
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
} as const;

export const TASK_PRIORITY_CONFIG = {
  URGENT: { label: "Urgent", dotClass: "bg-rose-500", textClass: "text-rose-500" },
  HIGH: { label: "High", dotClass: "bg-amber-500", textClass: "text-amber-500" },
  MEDIUM: { label: "Medium", dotClass: "bg-blue-500", textClass: "text-blue-500" },
  LOW: { label: "Low", dotClass: "bg-muted-foreground", textClass: "text-muted-foreground" },
} as const;

export const taskStatusSchema = z.enum([
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.REVIEW,
  TaskStatus.DONE,
]);

export const taskPrioritySchema = z.enum([
  TaskPriority.URGENT,
  TaskPriority.HIGH,
  TaskPriority.MEDIUM,
  TaskPriority.LOW,
]);

export const createTaskSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters.").max(200, "Title must be at most 200 characters."),
  description: z.string().max(2000, "Description must be at most 2000 characters.").optional().or(z.literal("")),
  status: taskStatusSchema.default(TaskStatus.TODO),
  priority: taskPrioritySchema.default(TaskPriority.MEDIUM),
  dueDate: z.string().optional().or(z.literal("")),
  projectId: z.string().min(1, "Project is required."),
});

export const updateTaskSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters.").max(200, "Title must be at most 200 characters.").optional(),
  description: z.string().max(2000, "Description must be at most 2000 characters.").optional(),
  status: taskStatusSchema.optional(),
  priority: taskPrioritySchema.optional(),
  dueDate: z.string().optional(),
  projectId: z.string().optional(),
});

export const updateTaskStatusSchema = z.object({
  status: taskStatusSchema,
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];
export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority];

export type TaskData = {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  dueDate: Date | null
  projectId: string
  project?: { id: string; name: string } | null
  userId: string
  createdAt: Date
  updatedAt: Date
}
