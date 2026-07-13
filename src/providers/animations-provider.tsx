"use client"

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion"

function AnimationsProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

export { AnimationsProvider }
