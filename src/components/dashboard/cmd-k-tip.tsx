"use client"

import { motion } from "framer-motion"
import { SearchIcon } from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

function CmdKTip() {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/20 p-3"
    >
      <div className="flex size-8 items-center justify-center rounded-lg bg-muted/50">
        <SearchIcon className="h-4 w-4 text-muted-foreground/70" />
      </div>
      <div className="flex-1">
        <p className="text-[13px] font-medium text-foreground/80">Quick search</p>
        <p className="text-xs text-muted-foreground/70">Find anything instantly</p>
      </div>
      <div className="flex items-center gap-1">
        <kbd className="rounded-md border border-border/50 bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70">
          ⌘
        </kbd>
        <kbd className="rounded-md border border-border/50 bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70">
          K
        </kbd>
      </div>
    </motion.div>
  )
}

export { CmdKTip }
