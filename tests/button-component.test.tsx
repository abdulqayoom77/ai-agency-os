// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import "@testing-library/jest-dom/vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { Button, buttonVariants } from "../src/components/ui/button"

describe("Button Component", () => {
  describe("Variants", () => {
it("renders with primary variant by default", () => {
    render(<Button data-testid="btn">Click</Button>)
    const btn = screen.getByTestId("btn")
    expect(btn).toHaveClass("bg-primary")
    expect(btn).toHaveClass("text-primary-foreground")
    expect(btn).toHaveAttribute("data-variant", "primary")
  })

    it("renders with outline variant", () => {
      render(<Button variant="outline" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("border-border/60")
    })

    it("renders with secondary variant", () => {
      render(<Button variant="secondary" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("bg-secondary")
    })

    it("renders with ghost variant", () => {
      render(<Button variant="ghost" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("hover:bg-muted/50")
    })

    it("renders with destructive variant", () => {
      render(<Button variant="destructive" data-testid="btn">Delete</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("bg-destructive/10")
    })

    it("renders with link variant", () => {
      render(<Button variant="link" data-testid="btn">Link</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("text-primary")
    })
  })

  describe("Sizes", () => {
    it("renders with default size", () => {
      render(<Button data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("h-9")
    })

    it("renders with xs size", () => {
      render(<Button size="xs" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("h-7")
    })

    it("renders with sm size", () => {
      render(<Button size="sm" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("h-8")
    })

    it("renders with lg size", () => {
      render(<Button size="lg" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("h-10")
    })

    it("renders with icon size", () => {
      render(<Button size="icon" data-testid="btn"><span>X</span></Button>)
      expect(screen.getByTestId("btn")).toHaveClass("size-9")
    })

    it("renders with icon-xs size", () => {
      render(<Button size="icon-xs" data-testid="btn"><span>X</span></Button>)
      expect(screen.getByTestId("btn")).toHaveClass("size-7")
    })

    it("renders with icon-sm size", () => {
      render(<Button size="icon-sm" data-testid="btn"><span>X</span></Button>)
      expect(screen.getByTestId("btn")).toHaveClass("size-8")
    })

    it("renders with icon-lg size", () => {
      render(<Button size="icon-lg" data-testid="btn"><span>X</span></Button>)
      expect(screen.getByTestId("btn")).toHaveClass("size-10")
    })
  })

  describe("States", () => {
    it("handles disabled state", () => {
      render(<Button disabled data-testid="btn">Click</Button>)
      const btn = screen.getByTestId("btn")
      expect(btn).toBeDisabled()
      expect(btn).toHaveAttribute("disabled")
    })

    it("handles loading state", () => {
      render(<Button data-testid="btn" aria-busy="true">Loading</Button>)
      expect(screen.getByTestId("btn")).toHaveAttribute("aria-busy", "true")
    })

    it("handles focus-visible ring", () => {
      render(<Button data-testid="btn">Click</Button>)
      const btn = screen.getByTestId("btn")
      fireEvent.focus(btn)
      expect(btn).toHaveClass("focus-visible:ring-3")
      expect(btn).toHaveClass("focus-visible:ring-ring/50")
    })
  })

  describe("Data attributes", () => {
    it("has data-slot button", () => {
      render(<Button data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveAttribute("data-slot", "button")
    })

    it("accepts custom className", () => {
      render(<Button className="custom-class" data-testid="btn">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveClass("custom-class")
    })

    it("accepts custom data attributes", () => {
      render(<Button data-testid="btn" data-custom="test">Click</Button>)
      expect(screen.getByTestId("btn")).toHaveAttribute("data-custom", "test")
    })
  })

  describe("buttonVariants utility", () => {
    it("returns correct classes for default variant", () => {
      const classes = buttonVariants({ variant: "default", size: "default" })
      expect(classes).toContain("bg-primary")
      expect(classes).toContain("text-primary-foreground")
    })

    it("returns correct classes for outline variant", () => {
      const classes = buttonVariants({ variant: "outline", size: "default" })
      expect(classes).toContain("border-border/60")
    })

    it("returns correct classes for sm size", () => {
      const classes = buttonVariants({ variant: "default", size: "sm" })
      expect(classes).toContain("h-8")
    })

    it("returns correct classes for icon size", () => {
      const classes = buttonVariants({ variant: "default", size: "icon" })
      expect(classes).toContain("size-9")
    })
  })
})