"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRightIcon, CheckIcon, SparklesIcon, ZapIcon } from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  Magnetic,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./motion-primitives"

const plans = [
  {
    name: "Starter",
    price: 29,
    priceLabel: null as string | null,
    period: "/mo",
    description: "Perfect for small agencies getting started.",
    features: ["Up to 5 clients", "10 projects", "Basic analytics", "Email support"],
    cta: "Get Started",
    variant: "default" as const,
    featured: false,
    accent: "#3b82f6",
  },
  {
    name: "Professional",
    price: 79,
    priceLabel: null as string | null,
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
    accent: "#7c3aed",
  },
  {
    name: "Enterprise",
    price: null as number | null,
    priceLabel: "Custom",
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
    accent: "#06b6d4",
  },
]

function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-muted/20 py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <SectionHeader
          icon={ZapIcon}
          badge="Pricing"
          before="Simple,"
          highlight="transparent"
          after="pricing"
          description="Choose the plan that fits your agency. Upgrade anytime."
        />

        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 0.12}
              className={`relative ${plan.featured ? "sm:col-span-2 lg:col-span-1 lg:-my-4" : ""}`}
            >
              {plan.featured && (
                <>
                  <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2">
                    <div className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-primary to-[#7c3aed] px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/30">
                      <SparklesIcon className="size-3" />
                      Most Popular
                      <span aria-hidden className="beam-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                    </div>
                  </div>
                  <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-b from-primary/25 via-[#7c3aed]/10 to-transparent blur-2xl" />
                  <div aria-hidden className="conic-border pointer-events-none absolute inset-0 z-10 rounded-xl" />
                </>
              )}
              <SpotlightCard
                variant={plan.variant}
                accent={plan.accent}
                tilt={plan.featured ? 3 : 4}
                className={`relative flex flex-col p-7 hover:shadow-2xl ${
                  plan.featured ? "py-9 ring-1 ring-primary/30" : ""
                }`}
              >
                <div className="mb-5">
                  <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div className="mb-7 flex items-baseline gap-1">
                  <span className="font-mono text-5xl font-bold tracking-tight text-foreground">
                    {plan.price !== null ? (
                      <CountUp value={plan.price} prefix="$" duration={1.4} delay={i * 0.12} />
                    ) : (
                      plan.priceLabel
                    )}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>

                <div className="mb-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                <ul className="mb-8 flex-1 space-y-3.5">
                  {plan.features.map((feature, fi) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: 0.3 + fi * 0.06, duration: 0.6, ease: EASE_OUT_EXPO }}
                      className="flex items-start gap-3 text-sm"
                    >
                      <span
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: `${plan.accent}22`, color: plan.accent }}
                      >
                        <CheckIcon className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <Magnetic strength={0.12} className="block">
                  <Button
                    variant={plan.featured ? "default" : "outline"}
                    size="lg"
                    className={`group w-full gap-2 ${
                      plan.featured ? "shadow-lg shadow-primary/30" : ""
                    }`}
                    nativeButton={false}
                    render={
                      <Link href={plan.name === "Enterprise" ? "/contact" : "/register"} />
                    }
                  >
                    {plan.cta}
                    <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Magnetic>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { PricingSection }
