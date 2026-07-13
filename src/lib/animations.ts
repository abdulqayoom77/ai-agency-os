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
}
