import * as React from "react"

import { cn } from "@/lib/utils"

const cardVariants = {
  default:
    "bg-card shadow-sm shadow-black/20 ring-1 ring-border/40 hover:shadow-md hover:shadow-black/25 hover:ring-border/60 dark:shadow-black/40 dark:ring-white/8 dark:hover:shadow-black/50 dark:hover:ring-white/12",
  elevated:
    "bg-surface-elevated shadow-lg shadow-black/25 ring-1 ring-border/30 hover:shadow-xl dark:shadow-black/50 dark:ring-white/8 dark:hover:shadow-black/60",
  gradient:
    "bg-gradient-to-br from-primary/[0.07] to-primary/[0.02] ring-1 ring-primary/[0.12] border border-primary/[0.08] hover:from-primary/[0.10] hover:to-primary/[0.04] dark:from-primary/[0.10] dark:to-primary/[0.04] dark:ring-primary/[0.18] dark:border-primary/[0.12]",
  glass:
    "bg-background/60 backdrop-blur-xl border border-white/20 shadow-md hover:bg-background/80 dark:bg-background/40 dark:border-white/10",
  bordered:
    "bg-card border-2 border-border/70 ring-0 shadow-none hover:border-primary/30 dark:border-white/10 dark:hover:border-primary/30",
} as const

type CardVariant = keyof typeof cardVariants

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  variant?: CardVariant
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl py-(--card-spacing) text-sm text-card-foreground transition-all duration-200 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        cardVariants[variant],
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-semibold tracking-tight group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground/70", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t border-border/50 bg-muted/30 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
