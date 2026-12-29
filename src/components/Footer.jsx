import { useRef } from 'react'
import gsap from 'gsap'
import { useGsap, revealStagger } from '../hooks/useMotion'

export default function Footer() {
  const lineRef = useRef(null)
  const spacerRef = useRef(null)

  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    revealStagger(
      [lineRef.current, spacerRef.current],
      { duration: 0.8, stagger: 0.2, from: { opacity: 0, y: 14 }, scrollTrigger: { trigger: lineRef.current, start: 'top 95%', toggleActions: 'play none none none' } }
    )
  })

  return (
    <footer className="border-t border-line bg-mist py-8 text-center">
      <div className="container text-[0.8rem] text-ink/50 tracking-wide uppercase">
        <p ref={lineRef}>Kilo. Full-stack developer.</p>
        <p ref={spacerRef} className="mt-2">&nbsp;</p>
      </div>
    </footer>
  )
}
