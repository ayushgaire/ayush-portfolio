import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { PROJECTS } from '../../data/content'

// The hero's 3D piece: Ayush's photo on top of four colored slabs, one per
// project, in the same colors as the project rows below. Pure CSS 3D — no
// WebGL, no extra library — so it costs nothing on a phone. It sways slowly
// on its own and leans toward the pointer; with reduced motion it holds one
// still angle.
export default function PhotoStack({ src, alt, caption }) {
  const reduce = useReducedMotion()
  const sceneRef = useRef(null)
  const tiltRef = useRef(null)
  const swayRef = useRef(null)
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const onMove = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const box = sceneRef.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const el = tiltRef.current
      if (!el) return
      swayRef.current?.classList.add('is-paused')
      el.style.setProperty('--ry', `${-14 + x * 26}deg`)
      el.style.setProperty('--rx', `${6 - y * 18}deg`)
    })
  }

  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    const el = tiltRef.current
    if (!el || reduce) return
    el.style.removeProperty('--ry')
    el.style.removeProperty('--rx')
    swayRef.current?.classList.remove('is-paused')
  }

  const slabs = PROJECTS.filter((p) => p.color)

  return (
    <figure className="hero-stack">
      <div ref={sceneRef} className="hero-stack__scene" onPointerMove={onMove} onPointerLeave={onLeave}>
        <div ref={swayRef} className={`hero-stack__sway ${reduce ? '' : 'is-idle'}`}>
        <div ref={tiltRef} className="hero-stack__tilt">
          {slabs.map((p, i) => (
            <div
              key={p.slug}
              className="hero-stack__slab"
              style={{ background: p.color, '--i': i + 1 }}
              aria-hidden="true"
            />
          ))}
          <img
            src={src}
            alt={alt}
            width="232"
            height="290"
            fetchpriority="high"
            className="hero-stack__photo"
          />
        </div>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[0.7rem] text-ink-3">{caption}</figcaption>
    </figure>
  )
}
