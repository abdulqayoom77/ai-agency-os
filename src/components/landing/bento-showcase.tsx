"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { SparklesIcon, FolderKanbanIcon, BarChart3Icon } from "lucide-react"

function BentoShowcase() {
  return (
    <section className="py-24 md:py-32 bg-muted/20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <BarChart3Icon className="size-3" />
            Showcase
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Built for{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              modern agencies
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A powerful dashboard that gives you complete visibility into your
            agency&apos;s performance.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card
              variant="glass"
              className="group h-full p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/20">
                <BarChart3Icon className="size-3" />
                Dashboard
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Your agency at a glance
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Real-time metrics and insights across all your clients and
                projects.
              </p>
              <div className="mt-6 rounded-xl bg-muted/50 p-4 ring-1 ring-white/10">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                    <div className="h-2 w-16 rounded-full bg-emerald-500/20 mb-2" />
                    <div className="h-6 w-14 rounded-lg font-mono font-bold text-emerald-500">
                      24
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Active
                    </div>
                  </div>
                  <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                    <div className="h-2 w-16 rounded-full bg-blue-500/20 mb-2" />
                    <div className="h-6 w-14 rounded-lg font-mono font-bold text-blue-500">
                      8
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      In Progress
                    </div>
                  </div>
                </div>
                <div className="mt-3 rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                  <div className="flex items-end gap-1.5 h-28">
                    {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-primary/30 to-primary/10 transition-all duration-300 hover:from-primary/50 hover:to-primary/20"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card
                variant="glass"
                className="group h-full p-6 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 ring-1 ring-violet-500/20">
                    <SparklesIcon className="size-5 text-violet-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      AI-Powered Workflows
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Automate repetitive tasks and let AI handle the busy work.
                      Focus on what matters.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <div className="rounded-full bg-violet-500/10 px-2.5 py-1 text-xs text-violet-500 ring-1 ring-violet-500/20">
                        Auto-assign
                      </div>
                      <div className="rounded-full bg-violet-500/10 px-2.5 py-1 text-xs text-violet-500 ring-1 ring-violet-500/20">
                        Smart routing
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card
                variant="glass"
                className="group h-full p-6 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 ring-1 ring-emerald-500/20">
                    <FolderKanbanIcon className="size-5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      Project Intelligence
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Smart project tracking with automated status updates and
                      deadline alerts.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <div className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-500 ring-1 ring-emerald-500/20">
                        Auto-updates
                      </div>
                      <div className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-500 ring-1 ring-emerald-500/20">
                        Deadline alerts
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { BentoShowcase }
