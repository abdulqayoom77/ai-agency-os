"use client"

import { motion } from "framer-motion"
import {
  BuildingIcon,
  CheckCircle2Icon,
  DollarSignIcon,
  ActivityIcon,
} from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./motion-primitives"

const metrics = [
  { value: 10000, suffix: "+", label: "Agencies", prefix: "", icon: BuildingIcon, accent: "#3b82f6", fill: 0.9 },
  { value: 500, suffix: "K+", label: "Tasks Completed", prefix: "", icon: CheckCircle2Icon, accent: "#10b981", fill: 0.75 },
  { value: 2, suffix: "M+", label: "Revenue Tracked", prefix: "$", icon: DollarSignIcon, accent: "#f59e0b", fill: 0.6 },
  { value: 99.9, suffix: "%", label: "Uptime", prefix: "", icon: ActivityIcon, accent: "#8b5cf6", fill: 0.999 },
]

function MetricsSection() {
  return (
    <section className="relative overflow-hidden bg-muted/20 py-24 md:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_75%)]" />
      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <SectionHeader
          before="Trusted by"
          highlight="thousands"
          description="Join the growing community of agencies using AI Agency OS."
        />

        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 0.1} className="h-full">
              <SpotlightCard accent={metric.accent} className="group gap-4 p-6 text-center hover:shadow-2xl md:p-8">
                <div
                  className="mx-auto flex size-11 items-center justify-center rounded-xl ring-1 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${metric.accent}33, ${metric.accent}0d)`,
                    color: metric.accent,
                    boxShadow: `inset 0 0 0 1px ${metric.accent}40`,
                  }}
                >
                  <metric.icon className="size-5" />
                </div>
                <div className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text font-mono text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                  <CountUp
                    value={metric.value}
                    decimals={metric.value % 1 !== 0 ? 1 : 0}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    delay={i * 0.12}
                  />
                </div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
                <div className="mx-auto h-1 w-16 overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    className="h-full origin-left rounded-full"
                    style={{ background: metric.accent }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: metric.fill }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: EASE_OUT_EXPO }}
                  />
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { MetricsSection }
