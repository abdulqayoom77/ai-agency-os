import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-[var(--radius-md)] p-4 text-sm flex items-start gap-3 border shadow-[var(--shadow-subtle)]",
  {
    variants: {
      variant: {
        error: "bg-destructive/10 text-destructive border-destructive/20",
        success: "bg-success/10 text-success border-success/20",
        info: "bg-info/10 text-info border-info/20",
        warning: "bg-warning/10 text-warning border-warning/20",
      },
    },
    defaultVariants: {
      variant: "error",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>) {
  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Alert, alertVariants }
