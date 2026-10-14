"use client"

import { motion } from "framer-motion"
import { BadgeCheckIcon, QuoteIcon, SparklesIcon, StarIcon } from "lucide-react"
import {
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./motion-primitives"

const testimonials = [
  {
    quote:
      "AI Agency OS transformed how we manage 50+ client projects. The AI workflows alone save us hours every week.",
    name: "Sarah Chen",
    role: "CEO at TechFlow",
    initials: "SC",
    rating: 5,
    result: "50+ projects, one workspace",
    accent: "#3b82f6",
    hue: "from-blue-500 to-cyan-400",
  },
  {
    quote:
      "Finally, a dashboard that doesn't look like it was built in 2015. Clean, fast, and actually enjoyable to use.",
    name: "Marcus Johnson",
    role: "COO at Digital Edge",
    initials: "MJ",
    rating: 5,
    result: "Clean, fast, enjoyable",
    accent: "#8b5cf6",
    hue: "from-violet-500 to-fuchsia-400",
  },
  {
    quote:
      "We switched from three different tools to AI Agency OS. Our team's productivity jumped 40% in the first month.",
    name: "Priya Patel",
    role: "Founder at Creative Labs",
    initials: "PP",
    rating: 5,
    result: "+40% productivity",
    accent: "#10b981",
    hue: "from-emerald-500 to-teal-400",
  },
]

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 translate-x-1/2 rounded-full bg-[#7c3aed]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <SectionHeader
          icon={SparklesIcon}
          badge="Testimonials"
          before="Loved by"
          highlight="agencies worldwide"
          description="See what our customers have to say."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className={`h-full ${i === 1 ? "lg:-translate-y-4" : ""}`}>
              <SpotlightCard
                accent={t.accent}
                className="group flex flex-col gap-0 p-7 hover:shadow-2xl"
              >
                <QuoteIcon
                  aria-hidden
                  className="absolute -right-2 -top-2 size-28 rotate-6 text-foreground/[0.04] transition-all duration-700 group-hover:rotate-0 group-hover:text-foreground/[0.08]"
                />

                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <motion.span
                        key={j}
                        initial={{ opacity: 0, scale: 0, rotate: -40 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: 0.3 + j * 0.07, type: "spring", stiffness: 420, damping: 16 }}
                      >
                        <StarIcon className="size-4 fill-amber-400 text-amber-400" />
                      </motion.span>
                    ))}
                  </div>
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{ background: `${t.accent}1f`, color: t.accent }}
                  >
                    {t.result}
                  </span>
                </div>

                <p className="flex-1 text-[15px] leading-relaxed text-foreground/85">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-7 flex items-center gap-3 border-t border-border/50 pt-5">
                  <div className={`relative flex size-11 items-center justify-center rounded-full bg-gradient-to-br ${t.hue} text-sm font-semibold text-white shadow-lg ring-2 ring-background transition-transform duration-500 group-hover:scale-110`}>
                    {t.initials}
                    <span className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-background">
                      <BadgeCheckIcon className="size-4 fill-primary text-background" />
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { TestimonialsSection }
