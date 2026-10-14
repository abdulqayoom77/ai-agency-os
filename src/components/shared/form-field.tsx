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
      className={cn("space-y-1.5", className)}
      {...props}
    />
  )
}

function FormFieldLabel({
  className,
  error,
  required,
  children,
  ...props
}: React.ComponentProps<typeof Label> & { error?: boolean; required?: boolean }) {
  return (
    <Label
      data-slot="form-field-label"
      className={cn(
        "text-sm font-medium",
        error && "text-destructive",
        required && "after:content-['*'] after:ml-1 after:text-destructive",
        className
      )}
      {...props}
    >
      {children}
    </Label>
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

function FormFieldHint({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="form-field-hint"
      className={cn("text-xs text-text-tertiary", className)}
      {...props}
    />
  )
}

export { FormField, FormFieldLabel, FormFieldError, FormFieldHint }
