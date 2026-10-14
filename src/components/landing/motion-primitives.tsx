"use client"

import * as React from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const

export const GRADIENT_TEXT =
  "bg-gradient-to-r from-primary via-[#7c3aed] to-primary bg-clip-text text-transparent shine-anim"

/* -------------------------------------------------------------------------- */
/* KineticText — masked, staggered word reveal                                */
/* -------------------------------------------------------------------------- */

export type TextSegment = { text: string; className?: string }

interface KineticTextProps {
  segments: TextSegment[]
  as?: "h1" | "h2" | "h3" | "p" | "span"
  className?: string
  delay?: number
  stagger?: number
  /** "mount" plays immediately, "view" plays when scrolled into view */
  trigger?: "mount" | "view"
}

export function KineticText({
  segments,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.07,
  trigger = "view",
}: KineticTextProps) {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLElement>(null)
  // Observe the container, not the words: words start clipped inside their
  // overflow-hidden masks, so an observer on them would never see them enter.
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const active = trigger === "mount" || inView
  const label = segments.map((s) => s.text).join(" ")

  const words: { word: string; className?: string }[] = []
  for (const seg of segments) {
    for (const word of seg.text.split(/\s+/).filter(Boolean)) {
      words.push({ word, className: seg.className })
    }
  }

  const variants = {
    hidden: { y: "115%", rotate: 5, opacity: 0, filter: "blur(6px)" },
    show: (i: number) => ({
      y: "0%",
      rotate: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, delay: delay + i * stagger, ease: EASE_OUT_EXPO },
    }),
  }

  return (
    <Tag ref={ref as React.Ref<never>} className={className} aria-label={label}>
      {words.map((w, i) => (
        <span
          key={`${w.word}-${i}`}
          aria-hidden="true"
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom last:mr-0"
        >
          <motion.span
            custom={i}
            variants={variants}
            initial={reduce ? "show" : "hidden"}
            animate={active ? "show" : "hidden"}
            className={cn("inline-block origin-bottom-left will-change-transform", w.className)}
          >
            {w.word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* -------------------------------------------------------------------------- */
/* RotatingWord — vertical word swap on a fixed-height line                   */
/* -------------------------------------------------------------------------- */

export function RotatingWord({
  words,
  interval = 2600,
  className,
}: {
  words: string[]
  interval?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = React.useState(0)
  const [prev, setPrev] = React.useState(-1)

  React.useEffect(() => {
    if (reduce) return
    const id = setInterval(() => {
      setIndex((i) => {
        setPrev(i)
        return (i + 1) % words.length
      })
    }, interval)
    return () => clearInterval(id)
  }, [reduce, words.length, interval])

  // All words share one grid cell, so the line width is stable (widest word)
  // and the swap is a true cross-fade with no empty frame.
  return (
    <span className="inline-grid overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom text-center">
      {words.map((word, i) => {
        const state =
          i === index
            ? { y: "0%", opacity: 1, filter: "blur(0px)" }
            : i === prev
              ? { y: "-100%", opacity: 0, filter: "blur(8px)" }
              : { y: "100%", opacity: 0, filter: "blur(8px)" }
        return (
          <motion.span
            key={word}
            aria-hidden={i !== index}
            initial={false}
            animate={state}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            style={{ gridArea: "1 / 1" }}
            className={cn("inline-block", className)}
          >
            {word}
          </motion.span>
        )
      })}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Reveal — scroll-triggered fade / rise / unblur                             */
/* -------------------------------------------------------------------------- */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  x?: number
  as?: "div" | "li" | "section"
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]
  return (
    <MotionTag
      initial={reduce ? false : { opacity: 0, y, x, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}

/* -------------------------------------------------------------------------- */
/* SectionHeader — badge + kinetic title + description                        */
/* -------------------------------------------------------------------------- */

export function SectionHeader({
  icon: Icon,
  badge,
  before,
  highlight,
  after,
  description,
  className,
}: {
  icon?: React.ComponentType<{ className?: string }>
  badge?: string
  before?: string
  highlight: string
  after?: string
  description?: string
  className?: string
}) {
  const segments: TextSegment[] = []
  if (before) segments.push({ text: before })
  segments.push({ text: highlight, className: GRADIENT_TEXT })
  if (after) segments.push({ text: after })

  return (
    <div className={cn("mx-auto mb-16 max-w-2xl text-center", className)}>
      {badge && (
        <Reveal y={12}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
            {Icon && <Icon className="size-3" />}
            {badge}
          </div>
        </Reveal>
      )}
      <KineticText
        as="h2"
        segments={segments}
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
      />
      {description && (
        <Reveal delay={0.25} y={16}>
          <p className="mt-4 text-lg text-muted-foreground">{description}</p>
        </Reveal>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* SpotlightCard — cursor spotlight + border glow + subtle 3D tilt           */
/* -------------------------------------------------------------------------- */

export function SpotlightCard({
  children,
  className,
  tilt = 5,
  variant = "glass",
  wrapperClassName,
  accent,
  ...rest
}: {
  children: React.ReactNode
  className?: string
  /** max tilt in degrees, 0 disables */
  tilt?: number
  variant?: React.ComponentProps<typeof Card>["variant"]
  wrapperClassName?: string
  /** CSS color for the spotlight / border glow, e.g. "#10b981" */
  accent?: string
} & Omit<React.ComponentProps<"div">, "children" | "className">) {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const rx = useSpring(0, { stiffness: 220, damping: 22 })
  const ry = useSpring(0, { stiffness: 220, damping: 22 })

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || e.pointerType === "touch") return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
    if (!reduce && tilt) {
      ry.set((px - 0.5) * tilt * 2)
      rx.set(-(py - 0.5) * tilt * 2)
    }
  }

  function onLeave() {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1000,
        ...(accent ? ({ "--spot": accent } as React.CSSProperties) : {}),
      }}
      className={cn("group/spot h-full", wrapperClassName)}
    >
      <Card
        variant={variant}
        className={cn("relative isolate h-full", className)}
        {...rest}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/[0.05] via-transparent to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-6 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
        <div
          aria-hidden
          className="spotlight-glow pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        />
        <div
          aria-hidden
          className="spotlight-border pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        />
        {children}
      </Card>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* Magnetic — element leans toward the cursor                                 */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: React.ReactNode
  strength?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 })

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || reduce || e.pointerType === "touch") return
    const r = el.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* CountUp — number that eases up when scrolled into view                     */
/* -------------------------------------------------------------------------- */

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 2.2,
  delay = 0,
  className,
  startOnMount = false,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  delay?: number
  className?: string
  startOnMount?: boolean
}) {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const format = React.useCallback(
    (n: number) =>
      `${prefix}${n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`,
    [prefix, suffix, decimals]
  )

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce) {
      el.textContent = format(value)
      return
    }
    if (!inView && !startOnMount) return
    const controls = animate(0, value, {
      duration,
      delay,
      ease: EASE_OUT_EXPO,
      onUpdate: (v) => {
        el.textContent = format(v)
      },
    })
    return () => controls.stop()
  }, [inView, startOnMount, reduce, value, duration, delay, format])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(reduce ? value : 0)}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Typewriter — cycles phrases, types and erases                              */
/* -------------------------------------------------------------------------- */

export function useTypewriter(phrases: string[], speed = 28, hold = 1800) {
  const reduce = useReducedMotion()
  const [text, setText] = React.useState(reduce ? phrases[0] : "")

  React.useEffect(() => {
    if (reduce) return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>

    const run = (phraseIdx: number, charIdx: number, erasing: boolean) => {
      if (cancelled) return
      const phrase = phrases[phraseIdx]
      if (!erasing) {
        setText(phrase.slice(0, charIdx))
        if (charIdx < phrase.length) {
          timer = setTimeout(() => run(phraseIdx, charIdx + 1, false), speed)
        } else {
          timer = setTimeout(() => run(phraseIdx, charIdx, true), hold)
        }
      } else {
        setText(phrase.slice(0, charIdx))
        if (charIdx > 0) {
          timer = setTimeout(() => run(phraseIdx, charIdx - 1, true), speed / 2)
        } else {
          timer = setTimeout(() => run((phraseIdx + 1) % phrases.length, 0, false), 300)
        }
      }
    }
    run(0, 0, false)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [reduce, phrases, speed, hold])

  return text
}

/* -------------------------------------------------------------------------- */
/* Marquee — infinite horizontal loop                                         */
/* -------------------------------------------------------------------------- */

export function Marquee({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("marquee marquee-mask overflow-hidden", className)}>
      <div className="marquee-track">
        <div className="flex shrink-0 items-center gap-16 pr-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16 pr-16" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* useMouseParallax — normalised pointer position (-0.5..0.5) as spring      */
/* -------------------------------------------------------------------------- */

export function useMouseParallax() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 90, damping: 20 })
  const sy = useSpring(my, { stiffness: 90, damping: 20 })

  const onMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduce || e.pointerType === "touch") return
      const r = e.currentTarget.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    },
    [reduce, mx, my]
  )
  const onLeave = React.useCallback(() => {
    mx.set(0)
    my.set(0)
  }, [mx, my])

  return { x: sx, y: sy, onMove, onLeave }
}
