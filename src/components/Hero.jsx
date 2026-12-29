import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGsap, EASE, floatNode } from '../hooks/useMotion'
import baseHero from '../assets/hero-unmasked.png'
import maskHero from '../assets/hero-mask.png'
import { Web } from './ui/Web'
import { Spider } from './ui/Spider'
import { MouseFollower } from './ui/MouseFollower'

export default function Hero() {
  const wrapRef = useRef(null)
  const titleRef = useRef(null)
  const imgLayers = useRef([])
  const eyebrowRef = useRef(null)
  const descRef = useRef(null)
  const ctaRefs = useRef([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const root = document.documentElement
    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`)
      root.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(wrapRef.current, { opacity: 1 })
      return
    }
    // Entrance timeline — separate from ambient
    const tl = gsap.timeline()

    tl.to(wrapRef.current, { opacity: 1, duration: 0.6, ease: EASE.sine })
    tl.fromTo(
      titleRef.current,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0)',
        duration: 1.4,
        ease: EASE.expo,
      },
      '-=0.4'
    )
    tl.fromTo(
      eyebrowRef.current,
      { y: 15, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: EASE.back,
      },
      '-=0.6'
    )
    tl.fromTo(
      descRef.current,
      { y: 15, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: EASE.sine,
      },
      '-=0.5'
    )
    tl.fromTo(
      ctaRefs.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: EASE.sine,
        stagger: 0.18,
      },
      '-=0.4'
    )
    tl.fromTo(
      imgLayers.current,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.3,
        ease: EASE.sine,
        stagger: 0.12,
      },
      '-=1'
    )
  })

  // Ambient parallax on image layers — continuous, separate from entrance
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18
      const y = (e.clientY / window.innerHeight - 0.5) * 18
      imgLayers.current.forEach((layer, i) => {
        const strength = 1 + i * 0.35
        gsap.to(layer, {
          x: x * strength,
          y: y * strength,
          duration: 1.6,
          ease: EASE.sine,
          overwrite: 'auto',
        })
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      imgLayers.current.forEach((layer) => gsap.killTweensOf(layer))
    }
  }, [])

  // Ambient float on decorative webs
  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    document.querySelectorAll('.hero-web').forEach((web, i) => {
      floatNode(web, { duration: 5 + i * 1.5, delay: i * 0.7, y: -14 })
    })
  })

  return (
    <section
      ref={wrapRef}
      className="relative w-full min-h-[100svh] overflow-hidden bg-mist"
      style={{ opacity: 0 }}
    >
      <div className="absolute inset-0 z-0">
        {[0, 1, 2].map((i) => (
          <img
            key={i}
            ref={(el) => (imgLayers.current[i] = el)}
            src={baseHero}
            alt=""
            className={`absolute mix-blend-multiply ${i % 2 === 0 ? 'grayscale' : ''} object-cover opacity-40`}
            style={{
              width: i === 0 ? '120vw' : i === 1 ? '90vw' : '70vw',
              height: i === 0 ? '120vw' : i === 1 ? '90vw' : '70vw',
              left: i === 0 ? '-10vw' : i === 1 ? '5vw' : '15vw',
              top: i === 0 ? '-10vw' : i === 1 ? '10vh' : '20vh',
              transform: i === 0 ? 'rotate(2deg)' : i === 1 ? 'rotate(-3deg)' : 'rotate(4deg)',
            }}
          />
        ))}
      </div>

      <Web className="hero-web absolute -top-24 -left-24 w-80 rotate-45" opacity={0.1} />
      <Web className="hero-web absolute -top-20 -right-20 w-64 -rotate-45" opacity={0.08} />
      <Web className="hero-web absolute bottom-32 left-1/2 w-96 rotate-90" opacity={0.06} />

      <div className="relative z-10 w-full min-h-[100svh] flex flex-col justify-center items-center px-6 text-center">
        <div className="relative w-full max-w-4xl">
          <img
            src={baseHero}
            alt=""
            className="w-full h-auto block opacity-85"
            style={{ width: '60vw', maxWidth: 560 }}
          />
          <img
            src={maskHero}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-85"
            style={{
              width: '60vw',
              maxWidth: 560,
              clipPath: `circle(240px at var(--mx, 50%) var(--my, 50%))`,
              transition: 'clip-path 0.1s',
            }}
          />
        </div>

        <div className="mt-16 relative z-10 mx-auto max-w-xl">
          <div ref={eyebrowRef} className="eyebrow mb-3">
            <Spider size="14" className="opacity-60" />
            CREATIVE DEVELOPER · FULL-STACK ENGINEER
          </div>
          <h1 ref={titleRef} className="mb-6 text-stroke">
            DIGITAL EXPERIENCES
          </h1>
          <p ref={descRef} className="mb-10 text-lg text-ink/60 max-w-md mx-auto tracking-wide">
            Building premium interfaces with React, Tailwind, and GSAP. Code
            crafted with intention, motion designed with purpose.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center hero-cta">
            <a
              ref={(el) => (ctaRefs.current[0] = el)}
              href="#work"
              className="btn btn-primary"
            >
              View Work
            </a>
            <a
              ref={(el) => (ctaRefs.current[1] = el)}
              href="#contact"
              className="btn btn-outline"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      <MouseFollower className="mix-blend-overlay" />
    </section>
  )
}
