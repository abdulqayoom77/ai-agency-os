import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

function FormField({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="form-field"
      className={cn("space-y-2", className)}
      {...props}
    />
  )
}

function FormFieldLabel({
  className,
  error,
  ...props
}: React.ComponentProps<typeof Label> & { error?: boolean }) {
  return (
    <Label
      data-slot="form-field-label"
      className={cn(error && "text-destructive", className)}
      {...props}
    />
  )
}

function FormFieldError({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="form-field-error"
      className={cn("text-xs text-destructive/80", className)}
      {...props}
    />
  )
}

export { FormField, FormFieldLabel, FormFieldError }
