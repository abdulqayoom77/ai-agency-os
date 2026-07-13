"use client"

import { motion } from "framer-motion"
import { TrendingUpIcon } from "lucide-react"
import { Sparkline } from "@/components/shared/sparkline"
import { pageItemVariants } from "@/lib/animations"

type TaskStats = {
  doneThisWeek: number
  totalActive: number
  dailyCompletions: number[]
}

function TaskStatsCard({
  taskStats,
  completionRate,
}: {
  taskStats: TaskStats
  completionRate: number
}) {
  return (
    <motion.div
      variants={pageItemVariants}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed] p-6 text-white shadow-xl shadow-primary/20 sm:p-8 lg:col-span-3"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

      <div className="relative z-10">
        <p className="text-sm font-medium text-white/60">Task Completion</p>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="font-mono text-4xl font-semibold tracking-tight md:text-5xl">
            {completionRate}%
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">
            <TrendingUpIcon className="h-3 w-3" />
            {taskStats.doneThisWeek} this week
          </span>
        </div>
        <p className="mt-1 text-sm text-white/50">
          {taskStats.totalActive} active task{taskStats.totalActive !== 1 ? "s" : ""} remaining
        </p>

        <div className="mt-5 flex items-end gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Completion rate</span>
              <span className="font-medium text-white/70">{completionRate}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-white/80"
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              />
            </div>
          </div>
        </div>

        <div className="mt-4 h-10 w-full opacity-60">
          <Sparkline data={taskStats.dailyCompletions} color="white" />
        </div>
      </div>
    </motion.div>
  )
}

export { TaskStatsCard }
