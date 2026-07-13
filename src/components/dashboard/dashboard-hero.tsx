"use client"

import { motion } from "framer-motion"
import { TrendingUpIcon } from "lucide-react"
import { slideUpVariants } from "@/lib/animations"

function DashboardHero() {
  return (
    <motion.div
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed] p-6 text-white shadow-2xl shadow-primary/20 sm:p-8"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
      <div className="relative z-10">
        <p className="text-sm font-medium text-white/70">Monthly Revenue</p>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="font-mono text-4xl font-semibold tracking-tight md:text-5xl">$24,500</span>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <TrendingUpIcon className="h-3 w-3" />
            +18%
          </span>
        </div>
        <p className="mt-1 text-sm text-white/60">from last month</p>
        <div className="mt-5 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-white/80" />
          </div>
          <span className="text-xs font-medium text-white/60">75% of goal</span>
        </div>
      </div>
    </motion.div>
  )
}

export { DashboardHero }
