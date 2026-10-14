"use client"

import { motion } from "framer-motion"
import { SparklesIcon, FolderKanbanIcon, BarChart3Icon } from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./motion-primitives"

const BARS = [40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95]

function BentoShowcase() {
  return (
    <section className="bg-muted/20 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <SectionHeader
          icon={BarChart3Icon}
          badge="Showcase"
          before="Built for"
          highlight="modern agencies"
          description="A powerful dashboard that gives you complete visibility into your agency's performance."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal x={-24} y={16} className="h-full">
            <SpotlightCard tilt={3} className="group h-full p-8 hover:shadow-xl hover:shadow-primary/5">
              <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/20">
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
                    <div className="text-xs text-muted-foreground">Active</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-emerald-500">
                      <CountUp value={24} duration={1.6} />
                    </div>
                  </div>
                  <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                    <div className="text-xs text-muted-foreground">In Progress</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-blue-500">
                      <CountUp value={8} duration={1.4} delay={0.1} />
                    </div>
                  </div>
                </div>
                <div className="mt-3 rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                  <div className="flex h-28 items-end gap-1.5">
                    {BARS.map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-primary/40 to-primary/10 transition-colors duration-300 hover:from-primary/70 hover:to-primary/30"
                        style={{ height: `${h}%` }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: EASE_OUT_EXPO }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal x={24} y={16} delay={0.1} className="flex-1">
              <SpotlightCard className="group justify-center p-6 hover:shadow-xl hover:shadow-violet-500/5">
                <div className="flex items-start gap-4">
                  <div className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 ring-1 ring-violet-500/20">
                    <SparklesIcon className="size-5 text-violet-500 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
                    <span className="ring-pulse absolute inset-0 rounded-xl ring-1 ring-violet-500/40" />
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
                      {["Auto-assign", "Smart routing"].map((tag) => (
                        <div
                          key={tag}
                          className="rounded-full bg-violet-500/10 px-2.5 py-1 text-xs text-violet-500 ring-1 ring-violet-500/20 transition-colors hover:bg-violet-500/20"
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal x={24} y={16} delay={0.2} className="flex-1">
              <SpotlightCard className="group justify-center p-6 hover:shadow-xl hover:shadow-emerald-500/5">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 ring-1 ring-emerald-500/20">
                    <FolderKanbanIcon className="size-5 text-emerald-500 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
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
                      {["Auto-updates", "Deadline alerts"].map((tag) => (
                        <div
                          key={tag}
                          className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-500 ring-1 ring-emerald-500/20 transition-colors hover:bg-emerald-500/20"
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export { BentoShowcase }
