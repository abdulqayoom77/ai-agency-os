"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckIcon, SparklesIcon, ZapIcon } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "Perfect for small agencies getting started.",
    features: [
      "Up to 5 clients",
      "10 projects",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get Started",
    variant: "default" as const,
    featured: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/mo",
    description: "For growing agencies that need more power.",
    features: [
      "Unlimited clients",
      "Unlimited projects",
      "AI workflows",
      "Priority support",
      "Advanced analytics",
      "Custom integrations",
    ],
    cta: "Get Started",
    variant: "gradient" as const,
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large agencies with custom needs.",
    features: [
      "Everything in Professional",
      "SSO & SAML",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
    variant: "elevated" as const,
    featured: false,
  },
]

function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-muted/20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <ZapIcon className="size-3" />
            Pricing
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Simple,{" "}
            <span className="bg-gradient-to-r from-primary to-[#7c3aed] bg-clip-text text-transparent">
              transparent
            </span>{" "}
            pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that fits your agency. Upgrade anytime.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative ${plan.featured ? "pt-8" : ""}`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                  <SparklesIcon className="size-3" />
                  Most Popular
                </div>
              )}
              <Card
                variant={plan.variant}
                className={`relative flex flex-col p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                  plan.featured
                    ? "ring-2 ring-primary/30 shadow-lg shadow-primary/10"
                    : ""
                }`}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold tracking-tight text-foreground font-mono">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                </div>
                <ul className="mb-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.featured ? "default" : "outline"}
                  className="w-full hover:scale-[1.02] transition-all"
                  nativeButton={false}
                  render={
                    <Link
                      href={
                        plan.name === "Enterprise" ? "/contact" : "/register"
                      }
                    />
                  }
                >
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { PricingSection }
