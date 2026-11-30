import { m, useReducedMotion } from 'motion/react'

// Scroll-in reveal. Every animation is subtle and earns its place, and it is
// fully disabled when the viewer prefers reduced motion.
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 20,
  once = true,
  className,
  ...rest
}) {
  const reduce = useReducedMotion()
  const Tag = m[as] || m.div

  if (reduce) {
    const Plain = as
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    )
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
