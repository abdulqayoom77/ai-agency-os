import { cn } from "@/lib/utils"

function ProgressBar({
  value,
  status,
  className,
}: {
  value: number
  status: "waiting" | "uploading" | "processing" | "completed" | "failed" | "cancelled"
  className?: string
}) {
  const color =
    status === "completed"
      ? "bg-emerald-500"
      : status === "failed"
        ? "bg-destructive"
        : status === "cancelled"
          ? "bg-muted-foreground/40"
          : "bg-primary"

  return (
    <div
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-full bg-muted/40",
        className
      )}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-300 ease-out",
          color,
          status === "uploading" && "animate-pulse"
        )}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  )
}

export { ProgressBar }
