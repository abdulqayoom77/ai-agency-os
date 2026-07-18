// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import "@testing-library/jest-dom/vitest"
import { render, screen } from "@testing-library/react"
import { Alert, alertVariants } from "../src/components/shared/alert"

describe("Alert Component", () => {
  describe("Variants", () => {
    it("renders error variant by default", () => {
      render(<Alert data-testid="alert">Error</Alert>)
      const alert = screen.getByTestId("alert")
      expect(alert).toHaveAttribute("role", "alert")
      expect(alert).toHaveClass("bg-destructive/10")
      expect(alert).toHaveClass("text-destructive")
    })

    it("renders success variant", () => {
      render(<Alert variant="success" data-testid="alert">Success</Alert>)
      expect(screen.getByTestId("alert")).toHaveClass("bg-success/10")
      expect(screen.getByTestId("alert")).toHaveClass("text-success")
    })

    it("renders info variant", () => {
      render(<Alert variant="info" data-testid="alert">Info</Alert>)
      expect(screen.getByTestId("alert")).toHaveClass("bg-info/10")
      expect(screen.getByTestId("alert")).toHaveClass("text-info")
    })

    it("renders warning variant", () => {
      render(<Alert variant="warning" data-testid="alert">Warning</Alert>)
      expect(screen.getByTestId("alert")).toHaveClass("bg-warning/10")
      expect(screen.getByTestId("alert")).toHaveClass("text-warning")
    })
  })

  describe("Accessibility", () => {
    it("has role=alert", () => {
      render(<Alert data-testid="alert">Content</Alert>)
      expect(screen.getByTestId("alert")).toHaveAttribute("role", "alert")
    })
  })

  describe("alertVariants utility", () => {
    it("returns correct classes for error variant", () => {
      const classes = alertVariants({ variant: "error" })
      expect(classes).toContain("bg-destructive/10")
      expect(classes).toContain("text-destructive")
    })

    it("returns correct classes for success variant", () => {
      const classes = alertVariants({ variant: "success" })
      expect(classes).toContain("bg-success/10")
      expect(classes).toContain("text-success")
    })

    it("returns correct classes for info variant", () => {
      const classes = alertVariants({ variant: "info" })
      expect(classes).toContain("bg-info/10")
      expect(classes).toContain("text-info")
    })

    it("returns correct classes for warning variant", () => {
      const classes = alertVariants({ variant: "warning" })
      expect(classes).toContain("bg-warning/10")
      expect(classes).toContain("text-warning")
    })
  })
})