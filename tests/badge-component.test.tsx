// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import "@testing-library/jest-dom/vitest"
import { render, screen } from "@testing-library/react"
import { Badge, badgeVariants } from "../src/components/ui/badge"

describe("Badge Component", () => {
  describe("Variants", () => {
    it("renders default variant", () => {
      render(<Badge data-testid="badge">Content</Badge>)
      const badge = screen.getByTestId("badge")
      expect(badge).toHaveClass("bg-primary")
      expect(badge).toHaveClass("text-primary-foreground")
    })

    it("renders secondary variant", () => {
      render(<Badge variant="secondary" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("bg-secondary")
    })

    it("renders destructive variant", () => {
      render(<Badge variant="destructive" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("bg-destructive")
    })

    it("renders success variant", () => {
      render(<Badge variant="success" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("bg-success")
    })

    it("renders warning variant", () => {
      render(<Badge variant="warning" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("bg-warning")
    })

    it("renders info variant", () => {
      render(<Badge variant="info" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("bg-info")
    })

    it("renders outline variant", () => {
      render(<Badge variant="outline" data-testid="badge">Content</Badge>)
      expect(screen.getByTestId("badge")).toHaveClass("border-border/60")
    })
  })

  describe("badgeVariants utility", () => {
    it("returns correct classes for default variant", () => {
      const classes = badgeVariants({ variant: "default" })
      expect(classes).toContain("bg-primary")
      expect(classes).toContain("text-primary-foreground")
    })

    it("returns correct classes for destructive variant", () => {
      const classes = badgeVariants({ variant: "destructive" })
      expect(classes).toContain("bg-destructive")
    })

    it("returns correct classes for outline variant", () => {
      const classes = badgeVariants({ variant: "outline" })
      expect(classes).toContain("border-border/60")
    })
  })
})