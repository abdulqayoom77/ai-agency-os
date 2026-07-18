import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full border border-border/50 bg-muted/20 px-3 py-2.5 text-sm transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] outline-none placeholder:text-text-tertiary focus-visible:border-primary/50 focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-primary/10 rounded-[var(--radius-md)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/50 aria-invalid:ring-3 aria-invalid:ring-destructive/10",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
