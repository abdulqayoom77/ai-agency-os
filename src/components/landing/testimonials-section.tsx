"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { QuoteIcon, StarIcon, SparklesIcon } from "lucide-react"

const testimonials = [
  {
    quote:
      "AI Agency OS transformed how we manage 50+ client projects. The AI workflows alone save us hours every week.",
    name: "Sarah Chen",
    role: "CEO at TechFlow",
    initials: "SC",
    rating: 5,
  },
  {
    quote:
      "Finally, a dashboard that doesn't look like it was built in 2015. Clean, fast, and actually enjoyable to use.",
    name: "Marcus Johnson",
    role: "COO at Digital Edge",
    initials: "MJ",
    rating: 5,
  },
  {
    quote:
      "We switched from three different tools to AI Agency OS. Our team's productivity jumped 40% in the first month.",
    name: "Priya Patel",
    role: "Founder at Creative Labs",
    initials: "PP",
    rating: 5,
  },
]

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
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
            Testimonials
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Loved by{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              agencies worldwide
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what our customers have to say.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                variant="glass"
                className="group flex h-full flex-col p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <StarIcon
                      key={j}
                      className="size-4 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
                <QuoteIcon className="mb-4 size-8 text-primary/20" />
                <p className="flex-1 text-sm text-muted-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-sm font-semibold text-primary ring-1 ring-primary/20">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { TestimonialsSection }
