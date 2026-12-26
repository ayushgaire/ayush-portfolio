import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// One-shot "has this scrolled into view yet" — reduced-motion shows
// everything immediately, otherwise an IntersectionObserver flips `shown`
// once and disconnects. Shared by OwnershipBar's fill animation and the
// Ledger's row/heading reveal.
export default function useRevealOnScroll() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [shown, setShown] = useState(reduce)

  useEffect(() => {
    if (reduce || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [reduce])

  return [ref, shown]
}
