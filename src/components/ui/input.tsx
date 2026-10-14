import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full min-w-0 border border-border/50 bg-muted/20 px-3 py-2 text-sm transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] outline-none placeholder:text-text-tertiary focus-visible:border-primary/50 focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-primary/10 rounded-[var(--radius-md)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/50 aria-invalid:ring-3 aria-invalid:ring-destructive/10 dark:bg-input/30 dark:focus-visible:bg-input/50 dark:disabled:bg-input/80",
        className
      )}
      {...props}
    />
  )
}

export { Input }
