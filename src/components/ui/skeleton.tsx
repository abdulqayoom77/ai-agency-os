import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const skeletonVariants = cva(
  "overflow-hidden rounded-[var(--radius-md)] bg-muted animate-pulse",
  {
    variants: {
      variant: {
        default: "",
        text: "h-4 w-full max-w-xs",
        card: "h-24 w-full",
        avatar: "h-10 w-10 rounded-full",
        button: "h-9 w-24 rounded-[var(--radius-md)]",
        circle: "h-10 w-10 rounded-full",
        input: "h-9 w-full rounded-[var(--radius-md)]",
        badge: "h-5 w-16 rounded-[var(--radius-sm)]",
      },
      animation: {
        pulse: "animate-pulse",
        shimmer: "animate-shimmer",
        wave: "animate-wave",
        none: "",
      },
    },
    compoundVariants: [
      { variant: "text", animation: "shimmer", className: "max-w-md" },
      { variant: "card", animation: "shimmer", className: "max-w-sm" },
    ],
    defaultVariants: {
      variant: "default",
      animation: "pulse",
    },
  }
)

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

function Skeleton({ className, variant, animation, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      data-animation={animation}
      className={cn(skeletonVariants({ variant, animation }), className)}
      {...props}
    />
  )
}

export { Skeleton, skeletonVariants }
