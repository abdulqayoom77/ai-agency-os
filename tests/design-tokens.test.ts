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
