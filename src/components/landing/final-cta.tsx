"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  ExternalLinkIcon,
  GlobeIcon,
  MailIcon,
  PlayIcon,
  SparklesIcon,
  StarIcon,
  ZapIcon,
} from "lucide-react"
import {
  CountUp,
  EASE_OUT_EXPO,
  KineticText,
  Magnetic,
  Reveal,
} from "./motion-primitives"

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Guides", href: "#" },
    { label: "Support", href: "#" },
    { label: "API Reference", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "GDPR", href: "#" },
  ],
}

const PERKS = ["No credit card required", "14-day free trial", "Cancel anytime"]

function Rings() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 800 800" className="spin-slow absolute h-[140%] w-auto min-w-[900px] opacity-40">
        <circle cx="400" cy="400" r="380" fill="none" stroke="white" strokeOpacity="0.25" strokeDasharray="2 14" />
        <circle cx="400" cy="400" r="300" fill="none" stroke="white" strokeOpacity="0.18" />
        <circle cx="400" cy="140" r="5" fill="white" fillOpacity="0.8" />
        <circle cx="660" cy="400" r="3" fill="white" fillOpacity="0.6" />
      </svg>
      <svg viewBox="0 0 800 800" className="spin-slow-rev absolute h-[100%] w-auto min-w-[640px] opacity-30">
        <circle cx="400" cy="400" r="380" fill="none" stroke="white" strokeOpacity="0.3" strokeDasharray="6 10" />
        <circle cx="180" cy="560" r="4" fill="white" fillOpacity="0.8" />
      </svg>
    </div>
  )
}

function CtaCard() {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || e.pointerType === "touch") return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <Reveal y={50}>
      <div
        ref={ref}
        onPointerMove={onMove}
        className="group/cta relative isolate overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl shadow-primary/30"
      >
        {/* background layers */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#2563eb] via-primary to-[#6d28d9]" />
        <div className="aurora-a absolute -top-24 -right-16 -z-10 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/30 blur-[110px]" />
        <div className="aurora-b absolute -bottom-32 -left-16 -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-300/30 blur-[110px]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
        <Rings />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/cta:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.16), transparent 65%)",
          }}
        />
        {!reduce && (
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/4 overflow-hidden">
            <div className="beam-sweep h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        )}

        {/* floating chips */}
        <div className="pointer-events-none absolute left-8 top-10 hidden lg:block xl:left-14">
          <div className="float-y flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white shadow-xl backdrop-blur-xl">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white/15">
              <ZapIcon className="size-4" />
            </span>
            <div>
              <div className="font-medium">Setup in minutes</div>
              <div className="text-white/60">Connect and go</div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-24 right-8 hidden lg:block xl:right-14">
          <div className="float-y flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white shadow-xl backdrop-blur-xl [animation-delay:1.5s]">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white/15">
              <SparklesIcon className="size-4" />
            </span>
            <div>
              <div className="font-medium">AI workflows included</div>
              <div className="text-white/60">On every plan</div>
            </div>
          </div>
        </div>

        {/* content */}
        <div className="relative px-6 py-16 text-center sm:px-12 md:py-20 lg:py-24">
          <Reveal y={12}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-white" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              Free for 14 days
            </div>
          </Reveal>

          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <KineticText segments={[{ text: "Ready to" }]} className="block" />
            <span className="block">
              <span className="relative inline-block">
                <KineticText segments={[{ text: "transform" }]} delay={0.15} />
                <svg
                  aria-hidden
                  viewBox="0 0 300 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full overflow-visible"
                >
                  <motion.path
                    d="M2 11 C 60 2, 140 2, 298 8"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.9"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.1, delay: 0.9, ease: EASE_OUT_EXPO }}
                  />
                </svg>
              </span>{" "}
              <KineticText segments={[{ text: "your agency?" }]} delay={0.3} />
            </span>
          </h2>

          <Reveal delay={0.35} y={16}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/75">
              Join thousands of agencies already using AI Agency OS to
              streamline their workflow and scale with AI.
            </p>
          </Reveal>

          <Reveal delay={0.5} y={16}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic>
                <Button
                  size="lg"
                  className="group gap-2 bg-white px-8 text-primary shadow-xl shadow-black/25 transition-shadow hover:bg-white hover:shadow-2xl hover:shadow-black/30"
                  render={<Link href="/register" />}
                  nativeButton={false}
                >
                  Get Started Free
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  size="lg"
                  variant="ghost"
                  className="gap-2 border border-white/30 bg-white/5 px-8 text-white backdrop-blur-md hover:bg-white/15 hover:text-white"
                  render={<a href="/demo" />}
                  nativeButton={false}
                >
                  <PlayIcon className="size-4" />
                  Explore live demo
                </Button>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.65} y={12}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-1.5">
                  <span className="flex size-4 items-center justify-center rounded-full bg-white/20">
                    <CheckIcon className="size-2.5 text-white" strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.8} y={12}>
            <div className="mt-10 flex items-center justify-center gap-3 border-t border-white/15 pt-8 text-sm text-white/70">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="size-4 fill-amber-300 text-amber-300" />
                ))}
              </div>
              <span>
                Trusted by{" "}
                <span className="font-semibold text-white">
                  <CountUp value={10000} suffix="+" duration={2} />
                </span>{" "}
                agencies
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </Reveal>
  )
}

function FinalCta() {
  return (
    <>
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
          <CtaCard />
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-border/40 bg-muted/20">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
          <div className="py-12 md:py-16">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
              <Reveal className="lg:col-span-2">
                <Link href="/" className="group flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
                    <SparklesIcon className="size-4 text-primary transition-transform duration-500 group-hover:rotate-[72deg]" />
                  </div>
                  <span className="text-lg font-semibold tracking-tight">
                    AI Agency OS
                  </span>
                </Link>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  The operating system for AI-powered agencies. Manage clients,
                  projects, tasks, and AI workflows.
                </p>
                <div className="mt-6 flex gap-3">
                  {[
                    { icon: GlobeIcon, label: "Twitter", href: "#" },
                    { icon: ExternalLinkIcon, label: "GitHub", href: "#" },
                    { icon: MailIcon, label: "LinkedIn", href: "#" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-background/50 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                    >
                      <social.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </Reveal>

              {Object.entries(footerLinks).map(([category, links], ci) => (
                <Reveal key={category} delay={0.08 * (ci + 1)}>
                  <h4 className="text-sm font-semibold text-foreground">
                    {category}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="link-underline text-sm text-muted-foreground hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          <div
            aria-hidden
            className="pointer-events-none select-none bg-gradient-to-b from-foreground/[0.12] to-transparent bg-clip-text text-center text-[clamp(3.5rem,15vw,13rem)] font-bold leading-[0.85] tracking-tighter text-transparent"
          >
            AI Agency OS
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-border/40 py-6 md:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AI Agency OS. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Privacy", "Terms", "Security"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="link-underline text-sm text-muted-foreground hover:text-foreground"
                >
                  {link}
                </a>
              ))}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="flex size-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                <ArrowUpIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export { FinalCta }
