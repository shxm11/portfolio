import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import profileImg from '../assets/profile.svg'

export default function HangingProfile({ triggerRef }) {
  const wrapRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const triggerEl = triggerRef?.current ?? wrapRef.current
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      // Entrance timeline — finite, no infinite tweens inside
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onComplete: () => {
          swingTween.play()
          glowTween.play()
        },
      })

      tl.fromTo(
        wrapRef.current,
        { y: -800 },
        {
          y: 0,
          duration: 1.4,
          ease: 'elastic.out(1, 0.6)',
        }
      )

      // Swing — symmetric, paused until entrance completes
      const swingTween = gsap.fromTo(
        wrapRef.current,
        { rotation: -3 },
        {
          rotation: 3,
          transformOrigin: 'top center',
          duration: 5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          paused: true,
        }
      )

      // Glow on the frame — paused until entrance completes, ~2s duration
      const glowTween = gsap.fromTo(
        frameRef.current,
        {
          boxShadow: '0 0 10px rgba(127, 29, 29, 0.06)',
        },
        {
          boxShadow:
            '0 0 30px rgba(127, 29, 29, 0.14), 0 0 60px rgba(127, 29, 29, 0.08)',
          duration: 2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          paused: true,
        }
      )
    })

    return () => ctx.revert()
  }, [triggerRef])

  return (
    <div ref={wrapRef} className="flex flex-col items-center">
      <div className="w-[2px] h-[300px] lg:h-[420px] bg-blood/40 origin-top" />
      <div
        ref={frameRef}
        className="mt-4 w-72 h-72 lg:w-80 lg:h-80 rounded-full border-4 border-blood overflow-hidden"
      >
        <img
          src={profileImg}
          alt="Profile"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-[filter] duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]"
        />
      </div>
    </div>
  )
}
