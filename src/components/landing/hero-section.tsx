"use client"

import * as React from "react"
import Link from "next/link"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ArrowRightIcon,
  CheckIcon,
  PlayIcon,
  SparklesIcon,
  TrendingUpIcon,
  BellRingIcon,
} from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  GRADIENT_TEXT,
  KineticText,
  Magnetic,
  RotatingWord,
  useMouseParallax,
  useTypewriter,
} from "./motion-primitives"

const AI_PHRASES = [
  "Summarising 14 client notes into a weekly report…",
  "Breaking “Website relaunch” into 12 tasks…",
  "Drafting a status email for Northwind Co…",
  "Flagging 3 projects at risk of slipping…",
]

const TASKS = [
  { label: "Brand guidelines review", color: "bg-emerald-500", done: true },
  { label: "Q3 campaign kickoff", color: "bg-blue-500", done: true },
  { label: "Client onboarding · Acme", color: "bg-amber-500", done: false },
  { label: "Retainer proposal draft", color: "bg-violet-500", done: false },
]

const BARS = [38, 62, 45, 78, 56, 70, 92, 64, 80, 88, 58, 96]

function HeroBackground({ mx, my }: { mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring> }) {
  const glowX = useTransform(mx, (v) => `${50 + v * 100}%`)
  const glowY = useTransform(my, (v) => `${30 + v * 100}%`)
  const background = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(520px circle at ${x} ${y}, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%)`
  )

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="aurora-a absolute -top-32 -right-24 h-[34rem] w-[34rem] rounded-full bg-primary/25 blur-[130px]" />
      <div className="aurora-b absolute top-1/3 -left-40 h-[30rem] w-[30rem] rounded-full bg-[#7c3aed]/20 blur-[130px]" />
      <div className="aurora-a absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-sky-500/15 blur-[130px]" />
      <motion.div className="absolute inset-0" style={{ background }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

function Sparkline() {
  const d = "M0,86 C40,80 60,62 100,66 C140,70 160,40 200,44 C240,48 260,22 300,26 C330,29 350,12 380,8"
  return (
    <svg viewBox="0 0 380 100" className="h-20 w-full overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="spark-stroke" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${d} L380,100 L0,100 Z`}
        fill="url(#spark-fill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#spark-stroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 1.8, ease: EASE_OUT_EXPO }}
      />
    </svg>
  )
}

function DashboardMock() {
  const aiText = useTypewriter(AI_PHRASES)

  return (
    <div className="relative rounded-2xl border border-white/20 bg-background/70 p-1 shadow-2xl shadow-primary/10 backdrop-blur-2xl dark:border-white/10">
      <div className="rounded-xl bg-muted/30 p-4 sm:p-6 md:p-8">
        <div className="mb-6 flex items-center gap-2">
          <div className="size-3 rounded-full bg-red-400/80" />
          <div className="size-3 rounded-full bg-yellow-400/80" />
          <div className="size-3 rounded-full bg-green-400/80" />
          <div className="ml-4 hidden h-7 w-64 items-center rounded-lg bg-background/60 px-3 font-mono text-[11px] text-muted-foreground sm:flex">
            app.aiagencyos.com/dashboard
          </div>
          <div className="ml-auto flex items-center gap-2 text-xs text-emerald-500">
            <span className="relative flex size-2">
              <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            <div className="rounded-xl bg-background/60 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Monthly revenue</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-500">
                  <TrendingUpIcon className="size-3" />
                  +12.4%
                </span>
              </div>
              <div className="mt-1 font-mono text-3xl font-bold text-foreground">
                <CountUp value={48250} prefix="$" startOnMount delay={0.8} duration={2.2} />
              </div>
              <div className="mt-2">
                <Sparkline />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-background/60 p-4 backdrop-blur-sm">
                <div className="text-xs text-muted-foreground">Active projects</div>
                <div className="mt-1 font-mono text-2xl font-bold text-emerald-500">
                  <CountUp value={24} startOnMount delay={1} duration={1.6} />
                </div>
                <div className="mt-3 flex h-8 items-end gap-1">
                  {BARS.map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-emerald-500/50 to-emerald-500/10"
                      style={{ height: `${h}%` }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 1.1 + i * 0.04, duration: 0.7, ease: EASE_OUT_EXPO }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-background/60 p-4 backdrop-blur-sm">
                <div className="text-xs text-muted-foreground">Tasks in progress</div>
                <div className="mt-1 font-mono text-2xl font-bold text-blue-500">
                  <CountUp value={8} startOnMount delay={1.1} duration={1.4} />
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-[#7c3aed]"
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ delay: 1.3, duration: 1.4, ease: EASE_OUT_EXPO }}
                  />
                </div>
                <div className="mt-2 text-[11px] text-muted-foreground">72% of sprint complete</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-background/60 p-4 backdrop-blur-sm">
              <div className="mb-3 text-xs font-medium text-muted-foreground">Today</div>
              <ul className="space-y-2.5">
                {TASKS.map((t, i) => (
                  <motion.li
                    key={t.label}
                    className="flex items-center gap-2 text-xs"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.12, duration: 0.6, ease: EASE_OUT_EXPO }}
                  >
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-full ${
                        t.done ? t.color : "border border-border"
                      }`}
                    >
                      {t.done && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.8 + i * 0.2, type: "spring", stiffness: 500, damping: 18 }}
                        >
                          <CheckIcon className="size-2.5 text-white" strokeWidth={3} />
                        </motion.span>
                      )}
                    </span>
                    <span className={t.done ? "text-muted-foreground line-through" : "text-foreground"}>
                      {t.label}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/15 to-[#7c3aed]/10 p-4 ring-1 ring-primary/20">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-primary">
                <SparklesIcon className="size-3.5" />
                AI Assistant
              </div>
              <p className="min-h-[3.6em] text-[11px] leading-relaxed text-foreground/80">
                {aiText}
                <span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-primary" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FloatingChip({
  className,
  delay,
  children,
  depth,
  x,
  y,
}: {
  className: string
  delay: number
  children: React.ReactNode
  depth: number
  x: ReturnType<typeof useSpring>
  y: ReturnType<typeof useSpring>
}) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth)
  return (
    <motion.div
      className={`absolute z-20 hidden md:block ${className}`}
      style={{ x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.7, ease: EASE_OUT_EXPO }}
    >
      <div className="float-y rounded-xl border border-white/20 bg-background/80 px-3.5 py-2.5 text-xs shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/10" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </motion.div>
  )
}

function HeroSection() {
  const reduce = useReducedMotion()
  const sectionRef = React.useRef<HTMLElement>(null)
  const { x, y, onMove, onLeave } = useMouseParallax()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const mockY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const mockScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2])

  const rotateY = useTransform(x, [-0.5, 0.5], [reduce ? 0 : -6, reduce ? 0 : 6])
  const rotateX = useTransform(y, [-0.5, 0.5], [reduce ? 0 : 5, reduce ? 0 : -5])

  return (
    <section
      ref={sectionRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <HeroBackground mx={x} my={y} />

      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="mb-8"
          >
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              <span className="relative flex size-2">
                <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-primary" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Now in public beta — Start free today
              <ArrowRightIcon className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </a>
          </motion.div>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            <KineticText
              trigger="mount"
              delay={0.15}
              segments={[{ text: "The operating system for" }]}
              className="block"
            />
            <span className="block">
              <KineticText
                trigger="mount"
                delay={0.55}
                segments={[{ text: "AI-powered", className: GRADIENT_TEXT }]}
              />{" "}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="inline-block"
              >
                <RotatingWord
                  words={["agencies", "studios", "startups", "creators"]}
                  className={GRADIENT_TEXT}
                />
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            Manage clients, projects, tasks, and AI workflows from one premium
            workspace. Built for modern agencies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE_OUT_EXPO }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Magnetic>
              <Button
                size="lg"
                className="group gap-2 px-6 shadow-lg shadow-primary/30 transition-shadow hover:shadow-xl hover:shadow-primary/40"
                render={<Link href="/register" />}
                nativeButton={false}
              >
                Get Started Free
                <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 px-6 backdrop-blur-sm"
                render={<a href="/demo" />}
                nativeButton={false}
              >
                <PlayIcon className="size-4" />
                View Live Demo
              </Button>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: mockY, scale: mockScale }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE_OUT_EXPO }}
          className="relative mx-auto mt-20 max-w-5xl [perspective:1400px]"
        >
          <FloatingChip className="-left-6 top-16 lg:-left-14" delay={1.6} depth={60} x={x} y={y}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
                <CheckIcon className="size-4" />
              </span>
              <div>
                <div className="font-medium text-foreground">Task completed</div>
                <div className="text-muted-foreground">Brand guidelines · just now</div>
              </div>
            </div>
          </FloatingChip>

          <FloatingChip className="-right-4 top-40 lg:-right-12" delay={2} depth={-50} x={x} y={y}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-violet-500/15 text-violet-500">
                <SparklesIcon className="size-4" />
              </span>
              <div>
                <div className="font-medium text-foreground">AI summary ready</div>
                <div className="text-muted-foreground">14 notes → 1 report</div>
              </div>
            </div>
          </FloatingChip>

          <FloatingChip className="-bottom-7 right-10 lg:right-24" delay={2.4} depth={40} x={x} y={y}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
                <BellRingIcon className="size-4" />
              </span>
              <div>
                <div className="font-medium text-foreground">Deadline tomorrow</div>
                <div className="text-muted-foreground">Retainer proposal</div>
              </div>
            </div>
          </FloatingChip>

          <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/30 via-primary/10 to-transparent blur-md" aria-hidden />
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
            <DashboardMock />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            {[
              { label: "AI-powered insights", color: "text-primary" },
              { label: "Real-time analytics", color: "text-emerald-500" },
              { label: "Smart automation", color: "text-violet-500" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <SparklesIcon className={`size-4 ${item.color}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export { HeroSection }
