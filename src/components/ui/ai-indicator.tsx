"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Loader2, Sparkles, Zap } from "lucide-react"

const aiIndicatorVariants = cva(
  "inline-flex items-center gap-2 text-sm font-medium",
  {
    variants: {
      state: {
        idle: "text-text-tertiary",
        thinking: "text-primary",
        streaming: "text-success",
        complete: "text-success",
        error: "text-destructive",
      },
      size: {
        sm: "text-xs gap-1.5",
        default: "text-sm gap-2",
        lg: "text-base gap-2.5",
      },
      variant: {
        inline: "",
        badge: "inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-sm)] bg-muted/50 border border-border/50",
        toast: "fixed bottom-4 right-4 z-50 px-4 py-3 rounded-[var(--radius-lg)] bg-card border border-border shadow-[var(--shadow-elevated)]",
      },
    },
    compoundVariants: [
      { state: "thinking", variant: "badge", className: "bg-primary/10 border-primary/20 text-primary" },
      { state: "streaming", variant: "badge", className: "bg-success/10 border-success/20 text-success" },
      { state: "error", variant: "badge", className: "bg-destructive/10 border-destructive/20 text-destructive" },
    ],
    defaultVariants: {
      state: "idle",
      size: "default",
      variant: "inline",
    },
  }
)

interface SpinnerProps {
  size?: "sm" | "default" | "lg"
  className?: string
}

function Spinner({ size = "default", className }: SpinnerProps) {
  const sizes = {
    sm: "h-3 w-3",
    default: "h-4 w-4",
    lg: "h-5 w-5",
  }
  return (
    <Loader2
      className={cn(
        "animate-spin text-primary",
        sizes[size],
        className
      )}
      aria-hidden="true"
    />
  )
}

interface PulseDotsProps {
  size?: "sm" | "default" | "lg"
  className?: string
  color?: "primary" | "success" | "warning"
}

function PulseDots({ size = "default", className, color = "primary" }: PulseDotsProps) {
  const sizes = {
    sm: "h-1.5 w-1.5",
    default: "h-2 w-2",
    lg: "h-2.5 w-2.5",
  }
  const colors = {
    primary: "bg-primary",
    success: "bg-success",
    warning: "bg-warning",
  }
  return (
    <span className={cn("inline-flex gap-1", className)} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            sizes[size],
            "rounded-full",
            colors[color],
            "animate-pulse",
            { "animation-delay-[0ms]": i === 0, "animation-delay-[150ms]": i === 1, "animation-delay-[300ms]": i === 2 }
          )}
        />
      ))}
    </span>
  )
}

interface AIStateIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof aiIndicatorVariants> {
  label?: string
  showIcon?: boolean
}

function AIStateIndicator({
  className,
  state = "idle",
  size = "default",
  variant = "inline",
  label,
  showIcon = true,
  children,
  ...props
}: AIStateIndicatorProps) {
  const stateIcons: Record<"idle" | "thinking" | "streaming" | "complete" | "error", React.ReactNode> = {
    idle: <Sparkles className="h-4 w-4 text-text-tertiary" aria-hidden="true" />,
    thinking: <Spinner size={size ?? "default"} />,
    streaming: <PulseDots size={size ?? "default"} color="success" />,
    complete: <Sparkles className="h-4 w-4 text-success" aria-hidden="true" />,
    error: <Zap className="h-4 w-4 text-destructive" aria-hidden="true" />,
  }

  const labels = {
    idle: "Ready",
    thinking: "Thinking…",
    streaming: "Generating…",
    complete: "Done",
    error: "Error",
  }

  return (
    <div
      data-slot="ai-indicator"
      data-state={state}
      data-size={size}
      data-variant={variant}
      className={cn(aiIndicatorVariants({ state, size, variant }), className)}
      {...props}
    >
{showIcon && stateIcons[state as keyof typeof stateIcons]}
        <span data-slot="ai-indicator-label" className="sr-only">
          {label ?? labels[state as keyof typeof labels]}
      </span>
      {variant !== "badge" && children ? (
        <span data-slot="ai-indicator-text">{label ?? labels[state as keyof typeof labels]}</span>
      ) : (
        children
      )}
    </div>
  )
}

export { AIStateIndicator, Spinner, PulseDots, aiIndicatorVariants }