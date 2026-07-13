"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { Card } from "@/components/ui/card"

const metrics = [
  { value: 10000, suffix: "+", label: "Agencies", prefix: "" },
  { value: 500, suffix: "K+", label: "Tasks Completed", prefix: "" },
  { value: 2, suffix: "M+", label: "Revenue Tracked", prefix: "$" },
  { value: 99.9, suffix: "%", label: "Uptime", prefix: "" },
]

function AnimatedNumber({
  value,
  suffix,
  prefix,
}: {
  value: number
  suffix: string
  prefix: string
}) {
  const [displayValue, setDisplayValue] = React.useState(0)
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  React.useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(current)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, value])

  const formatted =
    value >= 1000
      ? Math.floor(displayValue).toLocaleString()
      : value % 1 !== 0
        ? displayValue.toFixed(1)
        : Math.floor(displayValue).toString()

  return (
    <div ref={ref} className="text-4xl font-bold tracking-tight text-foreground font-mono sm:text-5xl lg:text-6xl">
      {prefix}
      {formatted}
      {suffix}
    </div>
  )
}

function MetricsSection() {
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
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              thousands
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the growing community of agencies using AI Agency OS.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                variant="glass"
                className="p-6 text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <AnimatedNumber
                  value={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                />
                <div className="mt-2 text-sm text-muted-foreground">
                  {metric.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { MetricsSection }
