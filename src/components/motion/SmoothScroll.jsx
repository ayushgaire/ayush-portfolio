import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'

// Lenis smooth scrolling at the document root. Smoothing is turned off for
// viewers who prefer reduced motion (native scrolling still works).
export default function SmoothScroll({ children }) {
  const reduce = useReducedMotion()
  return (
    <ReactLenis
      root
      options={{
        duration: 1.05,
        lerp: 0.1,
        smoothWheel: !reduce,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  )
}
