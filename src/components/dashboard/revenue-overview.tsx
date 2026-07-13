"use client"

import { motion } from "framer-motion"
import { TrendingUpIcon } from "lucide-react"
import { Sparkline } from "@/components/shared/sparkline"
import { pageItemVariants } from "@/lib/animations"

const revenueData = [12000, 14000, 13500, 16000, 18000, 19500, 21000, 22000, 24500]

function RevenueOverview() {
  return (
    <motion.div
      variants={pageItemVariants}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed] p-6 text-white shadow-xl shadow-primary/20 sm:p-8 lg:col-span-3"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

      <div className="relative z-10">
        <p className="text-sm font-medium text-white/60">Revenue</p>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="font-mono text-4xl font-semibold tracking-tight md:text-5xl">
            $24,500
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">
            <TrendingUpIcon className="h-3 w-3" />
            +18%
          </span>
        </div>
        <p className="mt-1 text-sm text-white/50">from last month</p>

        <div className="mt-5 flex items-end gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Monthly goal</span>
              <span className="font-medium text-white/70">$32,000</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-white/80"
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              />
            </div>
          </div>
        </div>

        <div className="mt-4 h-10 w-full opacity-60">
          <Sparkline data={revenueData} color="white" />
        </div>
      </div>
    </motion.div>
  )
}

export { RevenueOverview }
