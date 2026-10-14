"use client"

import { motion } from "framer-motion"
import {
  ArrowUpRightIcon,
  CheckIcon,
  CheckSquareIcon,
  FolderKanbanIcon,
  LayoutDashboardIcon,
  LockIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./motion-primitives"

/* -------------------------------------------------------------------------- */
/* Per-feature mini visuals                                                   */
/* -------------------------------------------------------------------------- */

const inView = { once: true, margin: "-40px" } as const

function ClientsVisual() {
  const rows = [
    { name: "Northwind Co", tag: "Active", tone: "bg-emerald-500/15 text-emerald-500", hue: "from-blue-500 to-cyan-400", i: "N" },
    { name: "Acme Studio", tag: "Onboarding", tone: "bg-amber-500/15 text-amber-500", hue: "from-violet-500 to-fuchsia-400", i: "A" },
    { name: "Brightside", tag: "Lead", tone: "bg-sky-500/15 text-sky-500", hue: "from-emerald-500 to-teal-400", i: "B" },
  ]
  return (
    <div className="space-y-2">
      {rows.map((r, idx) => (
        <motion.div
          key={r.name}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={inView}
          transition={{ delay: 0.15 + idx * 0.12, duration: 0.7, ease: EASE_OUT_EXPO }}
          className="flex items-center gap-3 rounded-xl bg-background/60 px-3 py-2 ring-1 ring-white/5"
        >
          <span className={`flex size-7 items-center justify-center rounded-full bg-gradient-to-br ${r.hue} text-[11px] font-semibold text-white`}>
            {r.i}
          </span>
          <span className="flex-1 text-xs font-medium text-foreground">{r.name}</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${r.tone}`}>{r.tag}</span>
        </motion.div>
      ))}
    </div>
  )
}

function ProjectsVisual() {
  const cols = [
    { title: "To do", cards: [60, 40] },
    { title: "In progress", cards: [75, 50] },
    { title: "Done", cards: [45] },
  ]
  return (
    <div className="grid grid-cols-3 gap-2">
      {cols.map((c, ci) => (
        <div key={c.title} className="rounded-xl bg-background/50 p-2 ring-1 ring-white/5">
          <div className="mb-2 text-[10px] font-medium text-muted-foreground">{c.title}</div>
          <div className="space-y-1.5">
            {c.cards.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ delay: 0.2 + ci * 0.1 + i * 0.08, duration: 0.6, ease: EASE_OUT_EXPO }}
                className={`rounded-lg bg-card p-2 ring-1 ring-white/10 ${
                  ci === 1 && i === 0 ? "float-y rotate-[-2deg] shadow-lg shadow-emerald-500/20 ring-emerald-500/40" : ""
                }`}
              >
                <div className="h-1.5 rounded-full bg-emerald-500/40" style={{ width: `${w}%` }} />
                <div className="mt-1.5 h-1 w-1/2 rounded-full bg-muted-foreground/20" />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function TasksVisual() {
  const tasks = [
    { t: "Review brand assets", p: "High", c: "bg-rose-500/15 text-rose-500", done: true },
    { t: "Send proposal to Acme", p: "Med", c: "bg-amber-500/15 text-amber-500", done: true },
    { t: "Weekly client report", p: "Low", c: "bg-sky-500/15 text-sky-500", done: false },
  ]
  return (
    <div className="space-y-2">
      {tasks.map((t, i) => (
        <motion.div
          key={t.t}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: EASE_OUT_EXPO }}
          className="flex items-center gap-2.5 rounded-xl bg-background/60 px-3 py-2 ring-1 ring-white/5"
        >
          <span className={`flex size-4 items-center justify-center rounded-full ${t.done ? "bg-amber-500" : "border border-border"}`}>
            {t.done && (
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={inView}
                transition={{ delay: 0.7 + i * 0.25, type: "spring", stiffness: 500, damping: 16 }}
              >
                <CheckIcon className="size-2.5 text-white" strokeWidth={3} />
              </motion.span>
            )}
          </span>
          <span className={`flex-1 text-xs ${t.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{t.t}</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${t.c}`}>{t.p}</span>
        </motion.div>
      ))}
    </div>
  )
}

function AiVisual() {
  const steps = [
    { label: "New client note", icon: UsersIcon },
    { label: "AI summarises", icon: SparklesIcon },
    { label: "Task created", icon: CheckSquareIcon },
  ]
  return (
    <div>
      <div className="relative flex items-center justify-between gap-2">
        <div className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-violet-500/10 via-violet-500/50 to-violet-500/10" />
        <div className="absolute inset-x-8 top-1/2 -translate-y-1/2">
          <span className="travel-x absolute -top-[3px] size-[7px] rounded-full bg-violet-400 shadow-[0_0_12px_2px] shadow-violet-500" />
        </div>
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inView}
            transition={{ delay: 0.2 + i * 0.2, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="relative z-10 flex flex-col items-center gap-2 rounded-xl bg-card px-3 py-2.5 ring-1 ring-violet-500/30"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
              <s.icon className="size-4" />
            </span>
            <span className="text-[11px] font-medium text-foreground">{s.label}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 space-y-1.5 rounded-xl bg-background/60 p-3 ring-1 ring-white/5">
        {[88, 64, 76].map((w, i) => (
          <motion.div
            key={i}
            initial={{ width: 0 }}
            whileInView={{ width: `${w}%` }}
            viewport={inView}
            transition={{ delay: 0.9 + i * 0.15, duration: 1, ease: EASE_OUT_EXPO }}
            className="h-1.5 rounded-full bg-gradient-to-r from-violet-500/50 to-violet-500/10"
          />
        ))}
      </div>
    </div>
  )
}

function AnalyticsVisual() {
  const bars = [34, 52, 41, 66, 58, 74, 62, 88, 70, 96]
  return (
    <div className="rounded-xl bg-background/60 p-3 ring-1 ring-white/5">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <div className="text-[10px] text-muted-foreground">Revenue · 30 days</div>
          <div className="font-mono text-xl font-bold text-foreground">
            <CountUp value={48250} prefix="$" duration={1.8} />
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-500">
          +<CountUp value={24.8} decimals={1} suffix="%" duration={1.8} />
        </span>
      </div>
      <div className="flex h-16 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={inView}
            transition={{ delay: 0.2 + i * 0.05, duration: 0.8, ease: EASE_OUT_EXPO }}
            style={{ height: `${h}%` }}
            className={`flex-1 origin-bottom rounded-t ${
              i === bars.length - 1
                ? "bg-gradient-to-t from-rose-500 to-rose-400 shadow-[0_0_16px] shadow-rose-500/50"
                : "bg-gradient-to-t from-rose-500/40 to-rose-500/10"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

function SecurityVisual() {
  return (
    <div className="flex items-center gap-4">
      <div className="relative flex size-20 shrink-0 items-center justify-center">
        <span className="ring-pulse absolute inset-2 rounded-full ring-1 ring-cyan-400/50" />
        <span className="ring-pulse absolute inset-2 rounded-full ring-1 ring-cyan-400/40 [animation-delay:1.2s]" />
        <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/25 to-cyan-500/5 ring-1 ring-cyan-400/30">
          <ShieldCheckIcon className="size-7 text-cyan-400" />
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["SSO", "SOC 2", "RBAC", "AES-256"].map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inView}
            transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 380, damping: 20 }}
            className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-400 ring-1 ring-cyan-500/20"
          >
            <LockIcon className="size-2.5" />
            {c}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Feature definitions — bento layout (2+1 / 1+2 / 2+1)                       */
/* -------------------------------------------------------------------------- */

const features = [
  {
    icon: UsersIcon,
    tag: "Clients",
    title: "Client Management",
    description: "Every relationship in one place — status, notes, and project history at a glance.",
    accent: "#3b82f6",
    iconWrap: "from-blue-500/25 to-blue-500/5 text-blue-400 ring-blue-500/30",
    span: "lg:col-span-2",
    visual: <ClientsVisual />,
  },
  {
    icon: FolderKanbanIcon,
    tag: "Projects",
    title: "Project Tracking",
    description: "Kanban boards and status updates that keep every project on track.",
    accent: "#10b981",
    iconWrap: "from-emerald-500/25 to-emerald-500/5 text-emerald-400 ring-emerald-500/30",
    span: "",
    visual: <ProjectsVisual />,
  },
  {
    icon: CheckSquareIcon,
    tag: "Tasks",
    title: "Task Management",
    description: "Prioritise work with smart boards, assignments, and deadlines.",
    accent: "#f59e0b",
    iconWrap: "from-amber-500/25 to-amber-500/5 text-amber-400 ring-amber-500/30",
    span: "",
    visual: <TasksVisual />,
  },
  {
    icon: SparklesIcon,
    tag: "AI",
    title: "AI Workflows",
    description: "Automate repetitive work — summaries, task breakdowns and drafts — triggered by what happens in your workspace.",
    accent: "#8b5cf6",
    iconWrap: "from-violet-500/25 to-violet-500/5 text-violet-400 ring-violet-500/30",
    span: "lg:col-span-2",
    visual: <AiVisual />,
  },
  {
    icon: LayoutDashboardIcon,
    tag: "Analytics",
    title: "Dashboard Analytics",
    description: "Real-time metrics, revenue tracking, and actionable insights.",
    accent: "#f43f5e",
    iconWrap: "from-rose-500/25 to-rose-500/5 text-rose-400 ring-rose-500/30",
    span: "lg:col-span-2",
    visual: <AnalyticsVisual />,
  },
  {
    icon: ShieldCheckIcon,
    tag: "Security",
    title: "Enterprise Security",
    description: "SOC 2 ready with encrypted data, SSO, and role-based access.",
    accent: "#06b6d4",
    iconWrap: "from-cyan-500/25 to-cyan-500/5 text-cyan-400 ring-cyan-500/30",
    span: "",
    visual: <SecurityVisual />,
  },
]

function FeaturesGrid() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <SectionHeader
          icon={SparklesIcon}
          badge="Features"
          before="Everything you need to"
          highlight="run your agency"
          description="A complete operating system designed for AI-powered agencies. From client onboarding to project delivery."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08} className={`h-full ${f.span}`}>
              <SpotlightCard
                accent={f.accent}
                tilt={3}
                className="group justify-between gap-6 p-6 hover:shadow-2xl"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`flex size-11 items-center justify-center rounded-xl bg-gradient-to-br ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${f.iconWrap}`}
                    >
                      <f.icon className="size-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-foreground/5 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                      {f.tag}
                      <ArrowUpRightIcon className="size-3 -translate-x-0.5 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {f.description}
                  </p>
                </div>
                <div>{f.visual}</div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { FeaturesGrid }
