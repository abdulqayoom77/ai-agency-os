"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { stagger, duration, easing } from "@/lib/animations"

const gridItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * stagger.normal,
      duration: duration.moderate,
      ease: easing.easeOut,
    },
  }),
}

function DashboardGrid({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const childArray = Array.isArray(children) ? children : [children]

  return (
    <div
      className={cn(
        "grid gap-4 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {childArray.map((child, i) => (
        <motion.div
          key={i}
          variants={gridItemVariants}
          custom={i}
          initial="hidden"
          animate="visible"
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}

export { DashboardGrid }
