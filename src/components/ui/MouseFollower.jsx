import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function MouseFollower({ className = "", size = 220 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    if (reducedMotion || !finePointer) {
      el.style.display = 'none'
      return
    }

    let isFirst = true
    const onMove = (e) => {
      const x = e.clientX - size / 2
      const y = e.clientY - size / 2
      if (isFirst) {
        gsap.set(el, { x, y })
        isFirst = false
      } else {
        gsap.to(el, { x, y, duration: 0.6, ease: 'sine.out', overwrite: 'auto' })
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.killTweensOf(el)
    }
  }, [size])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`fixed pointer-events-none z-[60] rounded-full border border-blood/25 bg-white/70 backdrop-blur-sm ${className}`}
      style={{
        width: size,
        height: size,
        left: 0,
        top: 0,
        transform: 'translate(-9999px, -9999px)',
      }}
    />
  )
}
