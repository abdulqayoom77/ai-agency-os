"use client"

import { motion } from "framer-motion"
import { EASE_OUT_EXPO, Reveal, SectionHeader, SpotlightCard } from "./motion-primitives"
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
        <SectionHeader
          icon={SparklesIcon}
          badge="How It Works"
          before="Get started in"
          highlight="three steps"
          description="Simple, fast, and designed to get you up and running quickly."
        />

        <div className="relative grid gap-8 md:grid-cols-3">
          <div className="absolute top-10 left-[calc(100%/6)] right-[calc(100%/6)] hidden h-px md:block">
            <div className="absolute inset-0 bg-border/60" />
            <motion.div
              className="absolute inset-0 origin-left bg-gradient-to-r from-primary via-[#7c3aed] to-primary"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1.8, delay: 0.3, ease: EASE_OUT_EXPO }}
            />
          </div>

          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.15} className="relative text-center">
              <SpotlightCard
                tilt={10}
                wrapperClassName="mx-auto h-auto w-fit"
                className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl p-0 hover:shadow-xl"
              >
                <div
                  className={`flex size-14 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} ring-1 ring-white/10`}
                >
                  <step.icon className={`size-6 ${step.iconColor}`} />
                </div>
              </SpotlightCard>
              <div className="mb-2 font-mono text-sm font-bold text-primary/70">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { HowItWorks }
