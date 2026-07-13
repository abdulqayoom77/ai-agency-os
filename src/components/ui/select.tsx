"use client"

import * as React from "react"
import { Select } from "@base-ui/react/select"

import { cn } from "@/lib/utils"

function SelectRoot(props: React.ComponentProps<typeof Select.Root>) {
  return <Select.Root data-slot="select-root" {...props} />
}

function SelectTrigger({ className, ...props }: Select.Trigger.Props) {
  return (
    <Select.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-9 w-full min-w-0 items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-2 text-sm outline-none transition-all duration-150 focus-visible:border-primary/50 focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-primary/10 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: Select.Value.Props) {
  return (
    <Select.Value
      data-slot="select-value"
      className={cn("truncate", className)}
      {...props}
    />
  )
}

function SelectContent({
  className,
  children,
  ...props
}: Select.Popup.Props) {
  return (
    <Select.Portal>
      <Select.Positioner className="z-50">
        <Select.Popup
          data-slot="select-content"
          className={cn(
            "max-h-60 overflow-auto rounded-xl border border-border/50 bg-popover p-1 text-popover-foreground shadow-lg",
            className
          )}
          {...props}
        >
          <Select.List className="p-1">{children}</Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  )
}

function SelectItem({ className, children, ...props }: Select.Item.Props) {
  return (
    <Select.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded-lg py-2 pl-3 pr-8 text-sm outline-none transition-colors duration-150 focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </Select.Item>
  )
}

export {
  SelectRoot as Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
}
