"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionPanel,
} from "@/components/ui/accordion"
import { HelpCircleIcon } from "lucide-react"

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

function FaqSection() {
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <HelpCircleIcon className="size-3" />
            FAQ
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Frequently asked{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              questions
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about AI Agency OS.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-2xl"
        >
          <Accordion multiple defaultValue={[0]}>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={i} className="mb-3">
                <AccordionTrigger className="hover:scale-[1.01] transition-all">
                  {faq.question}
                </AccordionTrigger>
                <AccordionPanel>{faq.answer}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}

export { FaqSection }
