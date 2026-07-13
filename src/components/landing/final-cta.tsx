"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRightIcon, SparklesIcon, GlobeIcon, MailIcon, ExternalLinkIcon } from "lucide-react"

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

function FinalCta() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-[120px]" />
            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-white/5 blur-[100px]" />

            <div className="relative z-10 p-12 text-center md:p-16 lg:p-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Ready to transform your agency?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                  Join thousands of agencies already using AI Agency OS to
                  streamline their workflow and scale with AI.
                </p>
                <Button
                  size="lg"
                  className="mt-8 gap-2 bg-white text-primary hover:bg-white/90 hover:scale-[1.02] transition-all shadow-lg shadow-black/20 px-8"
                  render={<Link href="/register" />}
                  nativeButton={false}
                >
                  Get Started Free
                  <ArrowRightIcon className="size-4" />
                </Button>
                <p className="mt-4 text-sm text-white/50">
                  No credit card required · 14-day free trial
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/40 bg-muted/20">
        <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
          <div className="py-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
              <div className="lg:col-span-2">
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/20">
                    <SparklesIcon className="size-4 text-primary" />
                  </div>
                  <span className="text-lg font-semibold tracking-tight">
                    AI Agency OS
                  </span>
                </Link>
                <p className="mt-4 max-w-xs text-sm text-muted-foreground">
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
                      className="flex size-9 items-center justify-center rounded-lg bg-background/50 text-muted-foreground transition-all hover:bg-background hover:text-foreground hover:scale-105"
                    >
                      <social.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>

              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="text-sm font-semibold text-foreground">
                    {category}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-border/40 py-6 md:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AI Agency OS. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Security"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export { FinalCta }
