"use client"

import { motion } from "framer-motion"
import { pageItemVariants } from "@/lib/animations"

function GreetingSection({ userName }: { userName: string | null }) {
  const now = new Date()
  const hours = now.getHours()
  const greeting =
    hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening"

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  return (
    <motion.div variants={pageItemVariants}>
      <p className="text-sm text-muted-foreground/70">{date}</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">
        {greeting}{userName ? `, ${userName}` : ""}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground/70">
        Here&apos;s your agency overview.
      </p>
    </motion.div>
  )
}

export { GreetingSection }
