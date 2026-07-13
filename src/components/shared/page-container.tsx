"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { pageContainerVariants } from "@/lib/animations"

function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      variants={pageContainerVariants}
      initial="hidden"
      animate="visible"
      className={cn("space-y-6", className)}
    >
      {children}
    </motion.div>
  )
}

export { PageContainer }
