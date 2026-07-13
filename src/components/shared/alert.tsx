import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-lg p-3 text-sm",
  {
    variants: {
      variant: {
        error: "bg-destructive/10 text-destructive",
        success: "bg-success/10 text-success",
        info: "bg-info/10 text-info",
        warning: "bg-warning/10 text-warning",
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
