"use client"

import { Marquee, Reveal } from "./motion-primitives"

const logos = [
  "TechFlow",
  "Digital Edge",
  "Creative Labs",
  "Nova Studios",
  "Apex Agency",
  "Pixel Works",
  "Northwind Co",
  "Brightside",
]

function LogoBar() {
  return (
    <section className="border-y border-border/40 bg-muted/20 py-14">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <Reveal y={10}>
          <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
            Trusted by leading agencies worldwide
          </p>
        </Reveal>
        <Marquee>
          {logos.map((name) => (
            <span
              key={name}
              className="cursor-default whitespace-nowrap text-xl font-semibold tracking-tight text-muted-foreground/40 transition-colors duration-300 hover:text-foreground"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

export { LogoBar }
