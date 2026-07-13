"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { UserPlusIcon, LayoutDashboardIcon, RocketIcon, SparklesIcon } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: UserPlusIcon,
    title: "Connect",
    description: "Sign up and connect your agency tools in minutes.",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-500",
  },
  {
    number: "02",
    icon: LayoutDashboardIcon,
    title: "Manage",
    description:
      "Organize clients, projects, and tasks from one dashboard.",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-500",
  },
  {
    number: "03",
    icon: RocketIcon,
    title: "Grow",
    description: "Track metrics, automate workflows, and scale with AI.",
    color: "from-violet-500/20 to-violet-500/5",
    iconColor: "text-violet-500",
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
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
            How It Works
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Get started in{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              three steps
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Simple, fast, and designed to get you up and running quickly.
          </p>
        </motion.div>

        <div className="relative grid gap-8 md:grid-cols-3">
          <div className="absolute top-12 left-[calc(50%/3)] right-[calc(50%/3)] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <Card
                variant="glass"
                className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div
                  className={`flex size-14 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} ring-1 ring-white/10`}
                >
                  <step.icon className={`size-6 ${step.iconColor}`} />
                </div>
              </Card>
              <div className="mb-2 text-sm font-bold text-primary/60">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { HowItWorks }
