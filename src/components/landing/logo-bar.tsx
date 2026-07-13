"use client"

import { motion } from "framer-motion"

const logos = [
  "TechFlow",
  "Digital Edge",
  "Creative Labs",
  "Nova Studios",
  "Apex Agency",
  "Pixel Works",
]

function LogoBar() {
  return (
    <section className="border-y border-border/40 bg-muted/20 py-16">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-muted-foreground mb-8"
        >
          Trusted by leading agencies worldwide
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="text-lg font-semibold text-muted-foreground/30 transition-all duration-300 hover:text-muted-foreground/60 hover:scale-105 cursor-default"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

export { LogoBar }
