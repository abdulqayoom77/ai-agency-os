/**
 * Design System — Motion Tokens
 *
 * Categories:
 * - Duration: timing scale (instant → slow)
 * - Easing: curve presets
 * - Stagger: child animation delays
 * - Variants: pre-built Framer Motion variant presets
 *   - Navigation: pageContainer, pageItem
 *   - State: fadeIn, slideUp, scaleIn
 *   - Feedback: skeleton
 *   - AI: aiThinking, aiStreaming, aiSuggestion
 *   - Micro-interactions: hoverScale, pressScale, focusRing
 *   - Celebration: celebrateIn
 */

const duration = {
  instant: 0,
  micro: 0.1,
  fast: 0.15,
  normal: 0.2,
  moderate: 0.3,
  slow: 0.5,
} as const

const easing = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeIn: [0.7, 0, 0.84, 0] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  spring: [0.32, 0.72, 0, 1] as const,
} as const

const stagger = {
  children: 0.04,
  fast: 0.02,
  normal: 0.04,
  slow: 0.08,
} as const

const pageContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.normal,
      delayChildren: 0.05,
    },
  },
} as const

const pageItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.moderate,
      ease: easing.easeOut,
    },
  },
} as const

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.normal, ease: easing.easeOut },
  },
} as const

const slideUpVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.moderate, ease: easing.easeOut },
  },
} as const

const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.normal, ease: easing.easeOut },
  },
} as const

const skeletonVariants = {
  animate: {
    backgroundPosition: ["0% 0%", "100% 0%"],
    transition: {
      duration: 1.5,
      ease: "linear" as const,
      repeat: Infinity,
    },
  },
} as const

// AI Motion — thinking, streaming, generation, suggestions
const aiThinkingVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      opacity: { duration: duration.fast, ease: easing.easeOut },
    },
  },
  pulse: {
    opacity: [0.4, 1, 0.4],
    transition: {
      duration: 1.2,
      ease: easing.easeInOut,
      repeat: Infinity,
    },
  },
} as const

const aiStreamingVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.fast,
      ease: easing.easeOut,
    },
  },
} as const

const aiSuggestionVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: duration.moderate,
      ease: easing.easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: {
      duration: duration.fast,
      ease: easing.easeIn,
    },
  },
} as const

// Micro-interaction presets
const hoverScaleVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: duration.fast, ease: easing.easeOut } },
  tap: { scale: 0.98, transition: { duration: duration.micro, ease: easing.easeIn } },
} as const

const pressScaleVariants = {
  rest: { scale: 1 },
  pressed: { scale: 0.97, transition: { duration: duration.micro, ease: easing.easeIn } },
} as const

// Celebration motion
const celebrateInVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: easing.spring,
    },
  },
} as const

// Slide variants
const slideInRightVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.moderate, ease: easing.easeOut },
  },
  exit: {
    opacity: 0,
    x: 24,
    transition: { duration: duration.fast, ease: easing.easeIn },
  },
} as const

const slideInBottomVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.moderate, ease: easing.easeOut },
  },
  exit: {
    opacity: 0,
    y: 48,
    transition: { duration: duration.fast, ease: easing.easeIn },
  },
} as const

export {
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
}
