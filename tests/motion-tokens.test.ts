import { describe, it, expect } from "vitest"
import {
  duration,
  easing,
  stagger,
  pageContainerVariants,
  pageItemVariants,
  fadeInVariants,
  slideUpVariants,
  scaleInVariants,
  skeletonVariants,
  aiThinkingVariants,
  aiStreamingVariants,
  aiSuggestionVariants,
  hoverScaleVariants,
  pressScaleVariants,
  celebrateInVariants,
  slideInRightVariants,
  slideInBottomVariants,
} from "../src/lib/animations"

describe("Motion Tokens — Duration", () => {
  it("should define 6 duration levels", () => {
    expect(duration.instant).toBe(0)
    expect(duration.micro).toBe(0.1)
    expect(duration.fast).toBe(0.15)
    expect(duration.normal).toBe(0.2)
    expect(duration.moderate).toBe(0.3)
    expect(duration.slow).toBe(0.5)
  })

  it("should have durations in ascending order", () => {
    expect(duration.instant).toBeLessThan(duration.micro)
    expect(duration.micro).toBeLessThan(duration.fast)
    expect(duration.fast).toBeLessThan(duration.normal)
    expect(duration.normal).toBeLessThan(duration.moderate)
    expect(duration.moderate).toBeLessThan(duration.slow)
  })
})

describe("Motion Tokens — Easing", () => {
  it("should define 4 easing curves", () => {
    expect(easing.easeOut).toHaveLength(4)
    expect(easing.easeIn).toHaveLength(4)
    expect(easing.easeInOut).toHaveLength(4)
    expect(easing.spring).toHaveLength(4)
  })
})

describe("Motion Tokens — Stagger", () => {
  it("should define 3 stagger speeds", () => {
    expect(stagger.fast).toBe(0.02)
    expect(stagger.normal).toBe(0.04)
    expect(stagger.slow).toBe(0.08)
  })

  it("should alias children to normal", () => {
    expect(stagger.children).toBe(stagger.normal)
  })
})

describe("Motion Tokens — Navigation Variants", () => {
  it("should export pageContainerVariants", () => {
    expect(pageContainerVariants.hidden).toBeDefined()
    expect(pageContainerVariants.visible).toBeDefined()
    expect(pageContainerVariants.visible.transition.staggerChildren).toBe(stagger.normal)
  })

  it("should export pageItemVariants", () => {
    expect(pageItemVariants.hidden).toBeDefined()
    expect(pageItemVariants.visible).toBeDefined()
    expect(pageItemVariants.hidden.y).toBe(8)
  })
})

describe("Motion Tokens — State Variants", () => {
  it("should export fadeInVariants", () => {
    expect(fadeInVariants.hidden.opacity).toBe(0)
    expect(fadeInVariants.visible.opacity).toBe(1)
  })

  it("should export slideUpVariants", () => {
    expect(slideUpVariants.hidden.y).toBe(16)
    expect(slideUpVariants.visible.y).toBe(0)
  })

  it("should export scaleInVariants", () => {
    expect(scaleInVariants.hidden.scale).toBe(0.95)
    expect(scaleInVariants.visible.scale).toBe(1)
  })
})

describe("Motion Tokens — Feedback Variants", () => {
  it("should export skeletonVariants with infinite repeat", () => {
    expect(skeletonVariants.animate.transition.repeat).toBe(Infinity)
  })
})

describe("Motion Tokens — AI Variants", () => {
  it("should export aiThinkingVariants with pulse animation", () => {
    expect(aiThinkingVariants.hidden).toBeDefined()
    expect(aiThinkingVariants.visible).toBeDefined()
    expect(aiThinkingVariants.pulse).toBeDefined()
    expect(aiThinkingVariants.pulse.opacity).toEqual([0.4, 1, 0.4])
  })

  it("should export aiStreamingVariants", () => {
    expect(aiStreamingVariants.hidden.opacity).toBe(0)
    expect(aiStreamingVariants.visible.opacity).toBe(1)
  })

  it("should export aiSuggestionVariants with exit state", () => {
    expect(aiSuggestionVariants.hidden).toBeDefined()
    expect(aiSuggestionVariants.visible).toBeDefined()
    expect(aiSuggestionVariants.exit).toBeDefined()
    expect(aiSuggestionVariants.exit.opacity).toBe(0)
  })
})

describe("Motion Tokens — Micro-interaction Variants", () => {
  it("should export hoverScaleVariants", () => {
    expect(hoverScaleVariants.rest.scale).toBe(1)
    expect(hoverScaleVariants.hover.scale).toBe(1.02)
    expect(hoverScaleVariants.tap.scale).toBe(0.98)
  })

  it("should export pressScaleVariants", () => {
    expect(pressScaleVariants.rest.scale).toBe(1)
    expect(pressScaleVariants.pressed.scale).toBe(0.97)
  })
})

describe("Motion Tokens — Celebration Variants", () => {
  it("should export celebrateInVariants", () => {
    expect(celebrateInVariants.hidden.scale).toBe(0.8)
    expect(celebrateInVariants.visible.scale).toBe(1)
  })
})

describe("Motion Tokens — Slide Variants", () => {
  it("should export slideInRightVariants with exit", () => {
    expect(slideInRightVariants.hidden.x).toBe(24)
    expect(slideInRightVariants.visible.x).toBe(0)
    expect(slideInRightVariants.exit.x).toBe(24)
  })

  it("should export slideInBottomVariants with exit", () => {
    expect(slideInBottomVariants.hidden.y).toBe(48)
    expect(slideInBottomVariants.visible.y).toBe(0)
    expect(slideInBottomVariants.exit.y).toBe(48)
  })
})
