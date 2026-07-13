import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground",
        primary:
          "border-primary/20 bg-primary/10 text-primary",
        secondary:
          "border-secondary bg-secondary text-secondary-foreground",
        success:
          "border-success/20 bg-success/10 text-success",
        destructive:
          "border-destructive/20 bg-destructive/10 text-destructive",
        warning:
          "border-warning/20 bg-warning/10 text-warning",
        outline:
          "border-border text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return (
    <div
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
