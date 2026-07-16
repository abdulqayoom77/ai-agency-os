"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlayIcon, Loader2Icon, BracesIcon } from "lucide-react"

export function VariablePanel({
  variables,
  onExecute,
  isExecuting,
}: {
  variables: string[]
  onExecute: (variables: Record<string, string>) => void
  isExecuting: boolean
}) {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(variables.map((v) => [v, ""]))
  )

  const allFilled = variables.every((v) => values[v]?.trim())
  const filledCount = variables.filter((v) => values[v]?.trim()).length

  if (variables.length === 0) {
    return (
      <div className="rounded-lg border border-border/50 bg-muted/30 p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <BracesIcon className="size-4" />
          <span>This template has no variables. Click Execute to run it directly.</span>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border/50 bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-muted/30">
        <div className="flex items-center gap-2">
          <BracesIcon className="size-4 text-violet-500" />
          <span className="text-xs font-medium">Variables</span>
          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            {filledCount}/{variables.length}
          </span>
        </div>
      </div>
      <div className="p-4 space-y-3">
        {variables.map((variable) => (
          <div key={variable} className="space-y-1.5">
            <Label htmlFor={`var-${variable}`} className="text-xs font-medium">
              {variable.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </Label>
            <Input
              id={`var-${variable}`}
              value={values[variable] ?? ""}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [variable]: e.target.value }))
              }
              placeholder={`Enter ${variable.replace(/_/g, " ")}`}
              className="h-9 text-sm"
            />
          </div>
        ))}

        <Button
          onClick={() => onExecute(values)}
          disabled={!allFilled || isExecuting}
          className="w-full cursor-pointer"
          size="sm"
        >
          {isExecuting ? (
            <Loader2Icon className="size-4 mr-2 animate-spin" />
          ) : (
            <PlayIcon className="size-4 mr-2" />
          )}
          {isExecuting ? "Executing..." : "Execute Prompt"}
        </Button>
      </div>
    </div>
  )
}
