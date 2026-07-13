"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  SparklesIcon,
  LayoutDashboardIcon,
  ShieldIcon,
} from "lucide-react"

const features = [
  {
    icon: UsersIcon,
    title: "Client Management",
    description:
      "Track every client relationship in one place with status, notes, and project history.",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-500",
  },
  {
    icon: FolderKanbanIcon,
    title: "Project Tracking",
    description:
      "Kanban boards, timelines, and status updates to keep every project on track.",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-500",
  },
  {
    icon: CheckSquareIcon,
    title: "Task Management",
    description:
      "Prioritize work with smart task boards, assignments, and deadline tracking.",
    color: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-500",
  },
  {
    icon: SparklesIcon,
    title: "AI Workflows",
    description:
      "Automate repetitive tasks with AI-powered workflows and intelligent suggestions.",
    color: "from-violet-500/20 to-violet-500/5",
    iconColor: "text-violet-500",
  },
  {
    icon: LayoutDashboardIcon,
    title: "Dashboard Analytics",
    description:
      "Real-time metrics, revenue tracking, and actionable insights at a glance.",
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-500",
  },
  {
    icon: ShieldIcon,
    title: "Enterprise Security",
    description:
      "SOC 2 ready with encrypted data, SSO, and role-based access control.",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconColor: "text-cyan-500",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

function FeaturesGrid() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <SparklesIcon className="size-3" />
            Features
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              run your agency
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete operating system designed for AI-powered agencies. From
            client onboarding to project delivery.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card
                variant="glass"
                className="group relative p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div
                    className={`mb-4 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} ring-1 ring-white/10`}
                  >
                    <feature.icon className={`size-5 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export { FeaturesGrid }
