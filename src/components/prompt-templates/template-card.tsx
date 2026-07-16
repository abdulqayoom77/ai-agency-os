"use client"

import {
  MoreHorizontalIcon,
  PinIcon,
  CopyIcon,
  Trash2Icon,
  PlayIcon,
  SparklesIcon,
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

export function TemplateCard({
  template,
  onExecute,
  onDuplicate,
  onTogglePin,
  onDelete,
}: {
  template: PromptTemplateData
  onExecute: () => void
  onDuplicate: () => void
  onTogglePin: () => void
  onDelete: () => void
}) {
  return (
    <div className="group relative flex flex-col rounded-xl border border-border/50 bg-card p-4 transition-all hover:border-primary/30 hover:shadow-md">
      {template.isPinned && (
        <div className="absolute -top-2 -right-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <PinIcon className="size-3" />
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
            <SparklesIcon className="size-4 text-violet-500" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-medium truncate">{template.name}</h3>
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

      <div className="flex flex-wrap gap-1 mb-3">
        <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          {template.category}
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
        <span>{template.executionCount} runs</span>
      </div>

      <Button
        variant="outline"
        size="sm"
        className="mt-3 w-full cursor-pointer"
        onClick={onExecute}
      >
        <PlayIcon className="size-3.5 mr-1.5" />
        Execute
      </Button>
    </div>
  )
}
