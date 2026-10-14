"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useSpring } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Magnetic } from "./motion-primitives"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  MenuIcon,
  PlayIcon,
  SparklesIcon,
  ArrowRightIcon,
  UsersIcon,
  CheckSquareIcon,
  ZapIcon,
  CreditCardIcon,
  BookOpenIcon,
} from "lucide-react"

const navLinks = [
  { label: "Features", href: "#features", icon: ZapIcon },
  { label: "How It Works", href: "#how-it-works", icon: BookOpenIcon },
  { label: "Pricing", href: "#pricing", icon: CreditCardIcon },
  { label: "Testimonials", href: "#testimonials", icon: UsersIcon },
  { label: "FAQ", href: "#faq", icon: CheckSquareIcon },
]

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-[#7c3aed] to-primary"
        style={{ scaleX }}
      />
    </div>
  )
}

function LandingNavbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState("")

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = navLinks.map((link) => link.href.replace("#", ""))
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(sections[i])
            return
          }
        }
      }
      setActiveSection("")
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-background/60 backdrop-blur-2xl shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className={`mx-auto flex max-w-[1400px] items-center justify-between px-4 transition-[height] duration-300 md:px-6 lg:px-8 ${scrolled ? "h-14" : "h-16"}`}>
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/20 transition-all duration-200 group-hover:scale-105 group-hover:ring-primary/30">
            <SparklesIcon className="size-4 text-primary transition-transform duration-500 group-hover:rotate-[72deg]" />
            <div className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 blur-xl transition-opacity group-hover:opacity-100" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            AI Agency OS
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "")
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-x-1 -bottom-[1px] h-[2px] rounded-full bg-primary"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            size="sm"
            render={<a href="/demo" />}
            nativeButton={false}
            className="gap-1.5 text-primary hover:text-primary"
          >
            <PlayIcon className="size-3.5" />
            Live Demo
          </Button>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/login" />}
            nativeButton={false}
            className="hover:scale-[1.02] transition-all"
          >
            Login
          </Button>
          <Magnetic strength={0.25}>
            <Button
              size="sm"
              render={<Link href="/register" />}
              nativeButton={false}
              className="group gap-1.5 shadow-sm shadow-primary/25 transition-shadow hover:shadow-md hover:shadow-primary/40"
            >
              Get Started
              <ArrowRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
          </Magnetic>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="lg:hidden hover:scale-[1.02] transition-all"
              >
                <MenuIcon className="size-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            }
          />
          <SheetContent side="right" className="w-[300px] sm:w-[340px] bg-background/95 backdrop-blur-2xl">
            <SheetHeader>
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "")
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:scale-[1.02] ${
                      isActive
                        ? "bg-primary/10 text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <link.icon className="size-4" />
                    {link.label}
                  </a>
                )
              })}
            </div>
            <div className="flex flex-col gap-2 p-4 pt-0">
              <Button
                variant="outline"
                className="w-full gap-1.5"
                render={<a href="/demo" />}
                nativeButton={false}
              >
                <PlayIcon className="size-3.5" />
                Live Demo
              </Button>
              <Button
                variant="ghost"
                className="w-full hover:scale-[1.02] transition-all"
                render={<Link href="/login" />}
                nativeButton={false}
              >
                Login
              </Button>
              <Button
                className="w-full gap-1.5 hover:scale-[1.02] transition-all"
                render={<Link href="/register" />}
                nativeButton={false}
              >
                Get Started
                <ArrowRightIcon className="size-3.5" />
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <ScrollProgress />
    </header>
  )
}

export { LandingNavbar }
