"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { HelpCircleIcon, PlusIcon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  EASE_OUT_EXPO,
  GRADIENT_TEXT,
  KineticText,
  Magnetic,
  Reveal,
  SpotlightCard,
} from "./motion-primitives"

const faqs = [
  {
    question: "What is AI Agency OS?",
    answer:
      "AI Agency OS is a premium operating system designed for AI-powered agencies. It combines client management, project tracking, task management, and AI workflows into one unified platform.",
  },
  {
    question: "How does the AI workflow feature work?",
    answer:
      "Our AI workflows automate repetitive tasks like status updates, deadline reminders, and report generation. You can create custom workflows or use our pre-built templates to save hours every week.",
  },
  {
    question: "Can I import data from other tools?",
    answer:
      "Yes! We support importing data from popular tools like Asana, Trello, Jira, and Monday.com. Our migration team can help you transfer your data seamlessly.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Absolutely. All plans come with a 14-day free trial. No credit card required. You can explore all features before committing.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We offer email support for all plans, priority support for Professional plans, and dedicated support with SLA for Enterprise customers. Our average response time is under 2 hours.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Security is our top priority. We use end-to-end encryption, SOC 2 compliance, and regular security audits. Your data is stored in secure, redundant data centers with 99.9% uptime.",
  },
]

function FaqItem({
  index,
  question,
  answer,
  open,
  onToggle,
}: {
  index: number
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}) {
  const id = React.useId()
  return (
    <motion.div
      layout="position"
      className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? "border-primary/40 bg-gradient-to-br from-primary/[0.09] via-card/60 to-card/40 shadow-lg shadow-primary/10"
          : "border-border/50 bg-card/40 hover:border-border hover:bg-card/70"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-primary to-[#7c3aed] transition-transform duration-500 ${
          open ? "scale-y-100" : "scale-y-0"
        }`}
      />
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-trigger`}
          onClick={onToggle}
          className="flex w-full items-center gap-4 px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:px-6"
        >
          <span
            className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
              open ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1 text-[15px] font-medium text-foreground sm:text-base">
            {question}
          </span>
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full ring-1 transition-all duration-300 ${
              open
                ? "rotate-45 bg-primary text-primary-foreground ring-primary"
                : "bg-foreground/5 text-muted-foreground ring-border group-hover:bg-foreground/10 group-hover:text-foreground"
            }`}
          >
            <PlusIcon className="size-4" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <p className="pb-5 pl-[4.25rem] pr-6 text-sm leading-relaxed text-muted-foreground sm:pr-16">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal y={12}>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                <HelpCircleIcon className="size-3" />
                FAQ
              </div>
            </Reveal>
            <KineticText
              as="h2"
              segments={[
                { text: "Frequently asked" },
                { text: "questions", className: GRADIENT_TEXT },
              ]}
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            />
            <Reveal delay={0.25} y={16}>
              <p className="mt-4 max-w-md text-lg text-muted-foreground">
                Everything you need to know about AI Agency OS. Can&apos;t find
                what you&apos;re looking for? Ask us directly.
              </p>
            </Reveal>

            <Reveal delay={0.35} y={20} className="mt-10 max-w-md">
              <SpotlightCard tilt={3} className="gap-5 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-primary/30">
                    <SparklesIcon className="size-5" />
                  </span>
                  <div className="text-xs leading-tight">
                    <div className="flex items-center gap-1.5 font-medium text-foreground">
                      <span className="relative flex size-2">
                        <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                      </span>
                      Support
                    </div>
                    <div className="mt-0.5 text-muted-foreground">
                      Average response under 2 hours
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-foreground">
                    Still have questions?
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The fastest way to find out is to try it. Every plan
                    starts with a 14-day free trial, no credit card required.
                  </p>
                </div>
                <Magnetic strength={0.2} className="self-start">
                  <Button
                    className="gap-2"
                    render={<Link href="/register" />}
                    nativeButton={false}
                  >
                    <SparklesIcon className="size-4" />
                    Start your free trial
                  </Button>
                </Magnetic>
              </SpotlightCard>
            </Reveal>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 0.06} y={20}>
                <FaqItem
                  index={i}
                  question={faq.question}
                  answer={faq.answer}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export { FaqSection }
