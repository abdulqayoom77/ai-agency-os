// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import "@testing-library/jest-dom/vitest"
import { render, screen } from "@testing-library/react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "../src/components/ui/card"

describe("Card Component", () => {
  describe("Variants", () => {
    it("renders with primary variant by default", () => {
      render(<Card data-testid="card">Content</Card>)
      const card = screen.getByTestId("card")
      expect(card).toHaveAttribute("data-variant", "primary")
    })

    it("renders with primary variant explicitly", () => {
      render(<Card variant="primary" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "primary")
    })

    it("renders with glass variant", () => {
      render(<Card variant="glass" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "glass")
    })

    it("renders with elevated variant", () => {
      render(<Card variant="elevated" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "elevated")
    })

    it("renders with gradient variant", () => {
      render(<Card variant="gradient" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "gradient")
    })

    it("renders with bordered/minimal variant", () => {
      render(<Card variant="bordered" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "bordered")
    })

    it("supports minimal alias", () => {
      render(<Card variant="minimal" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "minimal")
    })
  })

  describe("Sizes", () => {
    it("renders with default size", () => {
      render(<Card data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-size", "default")
    })

    it("renders with sm size", () => {
      render(<Card size="sm" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-size", "sm")
    })
  })

  describe("Sub-components", () => {
    it("renders CardHeader", () => {
      render(
        <Card>
          <CardHeader data-testid="header">Header</CardHeader>
        </Card>
      )
      expect(screen.getByTestId("header")).toBeInTheDocument()
    })

    it("renders CardTitle", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle data-testid="title">Title</CardTitle>
          </CardHeader>
        </Card>
      )
      expect(screen.getByTestId("title")).toHaveTextContent("Title")
    })

    it("renders CardDescription", () => {
      render(
        <Card>
          <CardHeader>
            <CardDescription data-testid="desc">Description</CardDescription>
          </CardHeader>
        </Card>
      )
      expect(screen.getByTestId("desc")).toHaveTextContent("Description")
    })

    it("renders CardAction", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardAction data-testid="action">Action</CardAction>
          </CardHeader>
        </Card>
      )
      expect(screen.getByTestId("action")).toBeInTheDocument()
    })

    it("renders CardContent", () => {
      render(
        <Card>
          <CardContent data-testid="content">Content</CardContent>
        </Card>
      )
      expect(screen.getByTestId("content")).toBeInTheDocument()
    })

    it("renders CardFooter", () => {
      render(
        <Card>
          <CardFooter data-testid="footer">Footer</CardFooter>
        </Card>
      )
      expect(screen.getByTestId("footer")).toBeInTheDocument()
    })
  })

  describe("Data attributes", () => {
    it("has data-slot='card'", () => {
      render(<Card data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveAttribute("data-slot", "card")
    })

    it("accepts custom className", () => {
      render(<Card className="custom-class" data-testid="card">Content</Card>)
      expect(screen.getByTestId("card")).toHaveClass("custom-class")
    })
  })
})
