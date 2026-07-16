"use client"

import {
  MoreHorizontalIcon,
  PinIcon,
  CopyIcon,
  Trash2Icon,
  PlayIcon,
  SparklesIcon,
  PencilIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { PromptTemplateData } from "@/lib/prompt-templates/actions"
import { PROMPT_CATEGORIES } from "@/config/prompt-templates"

const CATEGORY_COLORS: Record<string, { bg: string; text: string; darkBg: string; darkText: string }> = {
  content: { bg: "bg-blue-100", text: "text-blue-700", darkBg: "dark:bg-blue-900/30", darkText: "dark:text-blue-400" },
  seo: { bg: "bg-emerald-100", text: "text-emerald-700", darkBg: "dark:bg-emerald-900/30", darkText: "dark:text-emerald-400" },
  social: { bg: "bg-purple-100", text: "text-purple-700", darkBg: "dark:bg-purple-900/30", darkText: "dark:text-purple-400" },
  email: { bg: "bg-amber-100", text: "text-amber-700", darkBg: "dark:bg-amber-900/30", darkText: "dark:text-amber-400" },
  ads: { bg: "bg-rose-100", text: "text-rose-700", darkBg: "dark:bg-rose-900/30", darkText: "dark:text-rose-400" },
  strategy: { bg: "bg-cyan-100", text: "text-cyan-700", darkBg: "dark:bg-cyan-900/30", darkText: "dark:text-cyan-400" },
  general: { bg: "bg-muted", text: "text-muted-foreground", darkBg: "dark:bg-muted", darkText: "dark:text-muted-foreground" },
}

function getCategoryLabel(value: string): string {
  return PROMPT_CATEGORIES.find((c) => c.value === value)?.label ?? value
}

function getCategoryColors(value: string) {
  return CATEGORY_COLORS[value] ?? CATEGORY_COLORS.general
}

export function TemplateCard({
  template,
  onExecute,
  onEdit,
  onDuplicate,
  onTogglePin,
  onDelete,
}: {
  template: PromptTemplateData
  onExecute: () => void
  onEdit: () => void
  onDuplicate: () => void
  onTogglePin: () => void
  onDelete: () => void
}) {
  const catColors = getCategoryColors(template.category)

  return (
    <div className="group relative flex flex-col rounded-xl border border-border/50 bg-card p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-[0_4px_20px_-4px] hover:shadow-primary/10 hover:scale-[1.01]">
      {template.isPinned && (
        <div className="absolute -top-2 -right-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <PinIcon className="size-3" />
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5 min-w-0 cursor-pointer" onClick={onExecute}>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 transition-transform duration-200 group-hover:bg-violet-500/15 group-hover:scale-105">
            <SparklesIcon className="size-4.5 text-violet-500" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{template.name}</h3>
            {template.description && (
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {template.description}
              </p>
            )}
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              />
            }
          >
            <MoreHorizontalIcon className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onExecute}>
              <PlayIcon className="size-4 mr-2" />
              Execute
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onEdit}>
              <PencilIcon className="size-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDuplicate}>
              <CopyIcon className="size-4 mr-2" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onTogglePin}>
              <PinIcon className="size-4 mr-2" />
              {template.isPinned ? "Unpin" : "Pin"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onDelete} className="text-destructive">
              <Trash2Icon className="size-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium ${catColors.bg} ${catColors.text} ${catColors.darkBg} ${catColors.darkText}`}>
          {getCategoryLabel(template.category)}
        </span>
        {template.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        {template.tags.length > 2 && (
          <span className="text-[10px] text-muted-foreground">
            +{template.tags.length - 2}
          </span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between text-[10px] text-muted-foreground">
        <span>
          {template.variables.length > 0
            ? `${template.variables.length} variable${template.variables.length > 1 ? "s" : ""}`
            : "No variables"}
        </span>
        <span>{template.executionCount} run{template.executionCount !== 1 ? "s" : ""}</span>
      </div>

      <Button
        variant="outline"
        size="sm"
        className="mt-3 w-full cursor-pointer transition-colors group-hover:border-primary/30 group-hover:text-primary"
        onClick={onExecute}
      >
        <PlayIcon className="size-3.5 mr-1.5" />
        Execute
      </Button>
    </div>
  )
}
