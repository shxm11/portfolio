import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function MouseFollower({ className = "", size = 220 }) {
  const ref = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      gsap.to(ref.current, {
        x: e.clientX - size / 2,
        y: e.clientY - size / 2,
        duration: 0.9,
        ease: "sine.inOut",
        overwrite: true,
      })
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [size])

  return (
    <div
      ref={ref}
      className={`fixed pointer-events-none z-[60] rounded-full border border-blood/25 bg-white/70 backdrop-blur-sm ${className}`}
      style={{
        width: size,
        height: size,
        left: -size / 2,
        top: -size / 2,
      }}
    />
  )
}
