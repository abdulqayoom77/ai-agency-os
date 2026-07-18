import { describe, it, expect } from "vitest"
import fs from "fs"
import path from "path"

const globalsPath = path.resolve(__dirname, "../src/app/globals.css")
const globalsContent = fs.readFileSync(globalsPath, "utf-8")

describe("Design Tokens — Typography", () => {
  it("should define typography scale tokens in @theme inline", () => {
    const requiredTokens = [
      "--text-display",
      "--text-h1",
      "--text-h2",
      "--text-h3",
      "--text-body-lg",
      "--text-body",
      "--text-body-sm",
      "--text-caption",
      "--text-label",
    ]

    for (const token of requiredTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should define line height tokens", () => {
    const requiredTokens = [
      "--leading-display",
      "--leading-heading",
      "--leading-body",
      "--leading-tight",
      "--leading-snug",
    ]

    for (const token of requiredTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should define letter spacing tokens", () => {
    expect(globalsContent).toContain("--tracking-tight")
    expect(globalsContent).toContain("--tracking-normal")
    expect(globalsContent).toContain("--tracking-wide")
  })

  it("should define font weight tokens", () => {
    expect(globalsContent).toContain("--weight-normal")
    expect(globalsContent).toContain("--weight-medium")
    expect(globalsContent).toContain("--weight-semibold")
    expect(globalsContent).toContain("--weight-bold")
  })

  it("should define semantic text role tokens", () => {
    const textRoles = [
      "--text-primary",
      "--text-secondary",
      "--text-tertiary",
      "--text-disabled",
      "--text-inverse",
    ]

    for (const token of textRoles) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should map text roles to Tailwind color utilities", () => {
    expect(globalsContent).toContain("--color-text-primary")
    expect(globalsContent).toContain("--color-text-secondary")
    expect(globalsContent).toContain("--color-text-tertiary")
    expect(globalsContent).toContain("--color-text-disabled")
    expect(globalsContent).toContain("--color-text-inverse")
  })

  it("should define text-tertiary and text-disabled values in :root", () => {
    expect(globalsContent).toContain("--text-tertiary-val")
    expect(globalsContent).toContain("--text-disabled-val")
  })

  it("should define dark mode text-tertiary and text-disabled values", () => {
    const darkSection = globalsContent.split(".dark {")[1]
    expect(darkSection).toContain("--text-tertiary-val")
    expect(darkSection).toContain("--text-disabled-val")
  })
})

describe("Design Tokens — Spacing", () => {
  it("should define numeric spacing scale tokens", () => {
    const spacingTokens = [
      "--space-1",
      "--space-2",
      "--space-3",
      "--space-4",
      "--space-5",
      "--space-6",
      "--space-8",
      "--space-10",
      "--space-12",
      "--space-16",
      "--space-20",
      "--space-24",
      "--space-32",
      "--space-40",
      "--space-48",
      "--space-64",
    ]

    for (const token of spacingTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should define semantic spacing aliases", () => {
    const semanticTokens = [
      "--space-none",
      "--space-xxs",
      "--space-xs",
      "--space-sm",
      "--space-md",
      "--space-lg",
      "--space-xl",
      "--space-2xl",
      "--space-3xl",
      "--space-4xl",
    ]

    for (const token of semanticTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should have correct spacing values (8px base)", () => {
    expect(globalsContent).toContain("--space-1: 0.25rem")
    expect(globalsContent).toContain("--space-2: 0.5rem")
    expect(globalsContent).toContain("--space-3: 0.75rem")
    expect(globalsContent).toContain("--space-4: 1rem")
    expect(globalsContent).toContain("--space-6: 1.5rem")
    expect(globalsContent).toContain("--space-8: 2rem")
    expect(globalsContent).toContain("--space-12: 3rem")
    expect(globalsContent).toContain("--space-16: 4rem")
    expect(globalsContent).toContain("--space-24: 6rem")
    expect(globalsContent).toContain("--space-32: 8rem")
    expect(globalsContent).toContain("--space-48: 12rem")
    expect(globalsContent).toContain("--space-64: 16rem")
  })

  it("should map semantic aliases to numeric tokens", () => {
    expect(globalsContent).toContain("--space-none: 0")
    expect(globalsContent).toContain("--space-xxs: var(--space-1)")
    expect(globalsContent).toContain("--space-xs: var(--space-2)")
    expect(globalsContent).toContain("--space-sm: var(--space-3)")
    expect(globalsContent).toContain("--space-md: var(--space-4)")
    expect(globalsContent).toContain("--space-lg: var(--space-6)")
    expect(globalsContent).toContain("--space-xl: var(--space-8)")
    expect(globalsContent).toContain("--space-2xl: var(--space-12)")
    expect(globalsContent).toContain("--space-3xl: var(--space-16)")
    expect(globalsContent).toContain("--space-4xl: var(--space-24)")
  })
})

describe("Design Tokens — Elevation & Shadows", () => {
  it("should define 6-tier shadow scale", () => {
    const shadowTokens = [
      "--shadow-flat",
      "--shadow-subtle",
      "--shadow-default",
      "--shadow-elevated",
      "--shadow-overlay",
      "--shadow-modal",
    ]

    for (const token of shadowTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should define shadow color tokens", () => {
    const shadowColors = [
      "--shadow-color-subtle",
      "--shadow-color-default",
      "--shadow-color-elevated",
      "--shadow-color-overlay",
      "--shadow-color-modal",
    ]

    for (const token of shadowColors) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should define border width tokens", () => {
    expect(globalsContent).toContain("--border-width-none")
    expect(globalsContent).toContain("--border-width-thin")
    expect(globalsContent).toContain("--border-width-default")
    expect(globalsContent).toContain("--border-width-thick")
    expect(globalsContent).toContain("--border-width-emphasis")
  })

  it("should have flat shadow as none", () => {
    expect(globalsContent).toContain("--shadow-flat: none")
  })
})

describe("Design Tokens — Gradients & Charts", () => {
  it("should define gradient tokens", () => {
    const gradientTokens = [
      "--gradient-brand",
      "--gradient-surface",
      "--gradient-success",
      "--gradient-warning",
      "--gradient-ai",
      "--gradient-hero",
    ]

    for (const token of gradientTokens) {
      expect(globalsContent).toContain(token)
    }
  })

  it("should expand chart palette to 8 colors", () => {
    for (let i = 1; i <= 8; i++) {
      expect(globalsContent).toContain(`--chart-${i}`)
    }
  })

  it("should map chart colors to Tailwind utilities", () => {
    for (let i = 1; i <= 8; i++) {
      expect(globalsContent).toContain(`--color-chart-${i}`)
    }
  })

  it("should define dark mode chart colors", () => {
    const darkSection = globalsContent.split(".dark {")[1]
    for (let i = 1; i <= 8; i++) {
      expect(darkSection).toContain(`--chart-${i}`)
    }
  })
})
