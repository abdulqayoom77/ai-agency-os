"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const progressVariants = cva(
  "relative h-2 w-full overflow-hidden rounded-full bg-muted",
  {
    variants: {
      size: {
        sm: "h-1.5",
        default: "h-2",
        lg: "h-3",
      },
      variant: {
        default: "",
        success: "",
        warning: "",
        destructive: "",
      },
    },
    compoundVariants: [
      { variant: "success", className: "" },
      { variant: "warning", className: "" },
      { variant: "destructive", className: "" },
    ],
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
)

const progressIndicatorVariants = cva(
  "h-full transition-all duration-300 ease-out rounded-full",
  {
    variants: {
      variant: {
        default: "bg-primary",
        success: "bg-success",
        warning: "bg-warning",
        destructive: "bg-destructive",
      },
      indeterminate: {
        true: "animate-indeterminate",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      indeterminate: false,
    },
  }
)

export interface ProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value?: number
  max?: number
  indeterminate?: boolean
}

function Progress({
  className,
  size,
  variant,
  value = 0,
  max = 100,
  indeterminate = false,
  className: indicatorClassName,
  ...props
}: ProgressProps) {
  const percentage = indeterminate ? 100 : Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      data-slot="progress"
      className={cn(progressVariants({ size, variant }), className)}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className={cn(
          progressIndicatorVariants({ variant, indeterminate }),
          indeterminate ? "w-full" : `w-[${percentage}%]`
        )}
        style={!indeterminate ? { width: `${percentage}%` } : undefined}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={indeterminate ? undefined : `${Math.round(percentage)}%`}
      />
    </div>
  )
}

export { Progress }