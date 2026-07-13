"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRightIcon, PlayIcon, SparklesIcon } from "lucide-react"

function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7c3aed]/10 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Now in public beta — Start free today
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            The operating system for{" "}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-[#7c3aed] bg-clip-text text-transparent">
              AI-powered agencies
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-lg text-muted-foreground sm:text-xl lg:text-2xl"
          >
            Manage clients, projects, tasks, and AI workflows from one premium
            workspace. Built for modern agencies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              size="lg"
              className="gap-2 px-6 hover:scale-[1.02] transition-all shadow-lg shadow-primary/25"
              render={<Link href="/register" />}
              nativeButton={false}
            >
              Get Started Free
              <ArrowRightIcon className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 px-6 hover:scale-[1.02] transition-all backdrop-blur-sm"
              render={<a href="#features" />}
              nativeButton={false}
            >
              <PlayIcon className="size-4" />
              View Demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mt-20 max-w-5xl"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-sm" />
            <div className="relative rounded-2xl border border-white/20 bg-background/70 p-1 shadow-2xl shadow-black/10 backdrop-blur-2xl">
              <div className="rounded-xl bg-muted/30 p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <div className="size-3 rounded-full bg-red-400/80" />
                  <div className="size-3 rounded-full bg-yellow-400/80" />
                  <div className="size-3 rounded-full bg-green-400/80" />
                  <div className="ml-4 h-7 w-56 rounded-lg bg-background/50 backdrop-blur-sm" />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="md:col-span-2 space-y-4">
                    <div className="rounded-xl bg-background/50 p-5 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-3 w-24 rounded-full bg-primary/20" />
                        <div className="h-3 w-16 rounded-full bg-emerald-500/20" />
                      </div>
                      <div className="h-8 w-20 rounded-lg font-mono text-2xl font-bold text-primary">
                        $48,250
                      </div>
                      <div className="mt-3 h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-primary to-[#7c3aed]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                        <div className="h-2 w-16 rounded-full bg-emerald-500/20 mb-2" />
                        <div className="h-6 w-10 rounded-lg font-mono font-bold text-emerald-500">
                          24
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Active
                        </div>
                      </div>
                      <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                        <div className="h-2 w-16 rounded-full bg-blue-500/20 mb-2" />
                        <div className="h-6 w-10 rounded-lg font-mono font-bold text-blue-500">
                          8
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          In Progress
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                      <div className="h-2 w-20 rounded-full bg-muted-foreground/20 mb-3" />
                      <div className="space-y-2.5">
                        {[
                          { w: "w-5/6", color: "bg-emerald-500" },
                          { w: "w-4/5", color: "bg-blue-500" },
                          { w: "w-3/4", color: "bg-amber-500" },
                          { w: "w-2/3", color: "bg-violet-500" },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
                            <div className={`h-2 rounded-full bg-muted ${item.w}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                      <div className="h-2 w-16 rounded-full bg-violet-500/20 mb-2" />
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className="h-8 flex-1 rounded-lg bg-violet-500/10"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-primary" />
              <span>AI-powered insights</span>
            </div>
            <div className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-emerald-500" />
              <span>Real-time analytics</span>
            </div>
            <div className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-violet-500" />
              <span>Smart automation</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export { HeroSection }
