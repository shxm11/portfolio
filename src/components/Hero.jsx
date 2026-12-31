import { useEffect, useLayoutEffect, useRef, Fragment, useState } from 'react'
import gsap from 'gsap'
import bottomLayer from '../assets/hero-unmasked.webp'
import topMask from '../assets/hero-mask.webp'
import webImg from '../assets/web1.webp'
import spiderImg from '../assets/spydy.webp'

const MARQUEE_ITEMS = ['FULL STACK DEVELOPMENT', 'REACT · NEXT.JS', 'PYTHON · DJANGO', 'JAVA · SPRING BOOT', 'LANGGRAPH AGENTS']

const TITLE_LINES = ['SHAMKUMAR', 'NAICKER']

const SPIDER = '#c8102e'
const SPIDER_DARK = '#8c0a1e'
const NAICKER_COLOR = '#101014'

const WEB_PATTERN = (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 120 120"
    fill="none"
    stroke={SPIDER_DARK}
    strokeWidth="0.6"
    strokeLinecap="round"
    className="opacity-40 pointer-events-none select-none"
    aria-hidden="true"
  >
    {/* radial spokes from center */}
    <line x1="60" y1="60" x2="60" y2="8" />
    <line x1="60" y1="60" x2="112" y2="60" />
    <line x1="60" y1="60" x2="60" y2="112" />
    <line x1="60" y1="60" x2="8" y2="60" />
    <line x1="60" y1="60" x2="92" y2="28" />
    <line x1="60" y1="60" x2="28" y2="92" />
    <line x1="60" y1="60" x2="92" y2="92" />
    <line x1="60" y1="60" x2="28" y2="28" />
  {/* curved rings */}
  <circle cx="60" cy="60" r="24" />
  <circle cx="60" cy="60" r="48" />
  <circle cx="60" cy="60" r="90" />
  </svg>
)

export default function Hero() {
  const [hintVisible, setHintVisible] = useState(true)
  const [canHover] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )
  const heroRef = useRef(null)
  const maskRef = useRef(null)
  const websRef = useRef(null)
  const eyebrowRef = useRef(null)
  const titleRef = useRef(null)
  const leadRef = useRef(null)
  const ctaRef = useRef(null)
  const hangRef = useRef(null)
  const topTrackRef = useRef(null)
  const bottomTrackRef = useRef(null)
  const topMarqueeTween = useRef(null)
  const bottomMarqueeTween = useRef(null)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    if (!canHover) {
      maskRef.current.style.opacity = '0'
      return
    }

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, alpha: 1, size: 50 }
    const xTo = gsap.quickTo(pointer, 'x', { duration: 0.3, ease: 'power4.out' })
    const yTo = gsap.quickTo(pointer, 'y', { duration: 0.3, ease: 'power4.out' })

    const updateMask = () => {
      const { x, y, alpha, size } = pointer
      const mask = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,0.85) 40%, rgba(0,0,0,1) 100%)`
      maskRef.current.style.webkitMaskImage = mask
      maskRef.current.style.maskImage = mask
    }

    maskRef.current.style.maskRepeat = 'no-repeat'
    maskRef.current.style.webkitMaskRepeat = 'no-repeat'
    gsap.ticker.add(updateMask)
    updateMask()

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const onEnter = () => {
      setHintVisible(false)
      gsap.to(pointer, { alpha: 0, size: 700, duration: 0.8, ease: 'elastic.out(1, 0.7)', overwrite: 'auto' })
    }
    const onLeave = () => {
      gsap.to(pointer, { alpha: 1, size: 50, duration: 1.2, ease: 'power4.inOut', overwrite: 'auto' })
    }

    const heroEl = heroRef.current
    if (heroEl) {
      heroEl.addEventListener('mousemove', onMove)
      heroEl.addEventListener('mouseenter', onEnter)
      heroEl.addEventListener('mouseleave', onLeave)
    }

    return () => {
      if (heroEl) {
        heroEl.removeEventListener('mousemove', onMove)
        heroEl.removeEventListener('mouseenter', onEnter)
        heroEl.removeEventListener('mouseleave', onLeave)
      }
      gsap.ticker.remove(updateMask)
      gsap.killTweensOf(pointer)
    }
  }, [canHover])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) {
        gsap.set(bottomTrackRef.current, { x: '-50%' })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        websRef.current.children,
        { opacity: 0, scale: 0.5 },
        { opacity: 0.5, scale: 1, duration: 1.4, stagger: 0.25, ease: 'power2.out' }
      )
        .fromTo(titleRef.current, { y: -140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power2.inOut' }, 0)
        .fromTo(eyebrowRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.15)
        .fromTo(leadRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.45)
        .fromTo(
          ctaRef.current.children,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
          0.6
        )

      gsap.to(websRef.current.children, { rotation: 360, duration: 120, repeat: -1, ease: 'none' })
      gsap.to(websRef.current.children, { scale: 1.1, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      topMarqueeTween.current = gsap.to(topTrackRef.current, { x: '-50%', repeat: -1, duration: 15, ease: 'none' })
      gsap.set(bottomTrackRef.current, { x: '-50%' })
      bottomMarqueeTween.current = gsap.to(bottomTrackRef.current, { x: '0%', repeat: -1, duration: 20, ease: 'none' })
      gsap.to('.marquee-text', { y: -4, yoyo: true, repeat: -1, duration: 0.8, ease: 'sine.inOut', stagger: 0.1 })
    })
    return () => ctx.revert()
  }, [])

  const slowMarquee = () => {
    const tweens = [topMarqueeTween.current, bottomMarqueeTween.current].filter(Boolean)
    if (tweens.length > 0) {
      gsap.to(tweens, { timeScale: 0.1, duration: 0.8, ease: 'power2.out', overwrite: true })
    }
  }

  const resumeMarquee = () => {
    const tweens = [topMarqueeTween.current, bottomMarqueeTween.current].filter(Boolean)
    if (tweens.length > 0) {
      gsap.to(tweens, { timeScale: 1, duration: 0.8, ease: 'power2.out', overwrite: true })
    }
  }

  const renderTrack = () => (
    <Fragment>
      <div className="flex items-center h-full w-max">
        {[0, 1, 2].map((copy) => (
          <div key={copy} className="flex items-center h-full shrink-0" aria-hidden={copy > 0 ? 'true' : undefined}>
            {MARQUEE_ITEMS.map((text, i) => (
              <Fragment key={`${copy}-${i}`}>
                <span className="marquee-text mx-3 sm:mx-4 md:mx-6 text-sm md:text-base lg:text-xl font-black uppercase italic tracking-widest whitespace-nowrap shrink-0 drop-shadow-sm">
                  {text}
                </span>
                <img
                  src={i % 2 === 0 ? spiderImg : webImg}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="mx-3 sm:mx-4 md:mx-6 h-5 sm:h-6 md:h-8 lg:h-10 w-auto object-contain shrink-0 drop-shadow-md"
                />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </Fragment>
  )

  return (
    <Fragment>
      <section
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden flex items-center justify-center cursor-crosshair touch-action-pan-y"
      >
        <img src={bottomLayer} alt="Bottom Identity Layer" decoding="async" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-10" />
        <img ref={maskRef} src={topMask} alt="Top Mask Layer" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-20" />
        <div ref={websRef} className="absolute inset-0 pointer-events-none z-[25] overflow-hidden">
          <img
            src={webImg}
            alt="Spider Web Top"
            decoding="async"
            className="absolute top-0 left-0 w-44 h-44 sm:w-64 sm:h-64 md:w-[400px] md:h-[400px] object-contain opacity-40 sm:opacity-50 [translate:-25%_-25%] mix-blend-multiply"
          />
          <img
            src={webImg}
            alt="Spider Web Bottom"
            decoding="async"
            className="absolute bottom-0 right-0 w-52 h-52 sm:w-72 sm:h-72 md:w-[500px] md:h-[500px] object-contain opacity-40 sm:opacity-50 [translate:25%_25%] mix-blend-multiply"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[26] w-[88%] md:w-[58%] bg-gradient-to-r from-paper via-paper/75 to-transparent"
        />
        <div className="absolute inset-0 z-30 flex items-center pointer-events-none">
          <div className="shell grid-12 w-full">
            <div className="col-span-4 md:col-span-9 lg:col-span-7 flex flex-col gap-3 drop-shadow-md">
              <span ref={eyebrowRef} className="type-label text-spider">
                Your Friendly Neighborhood Engineer
              </span>
              <div ref={hangRef} className="relative self-start">
                <h1
                  ref={titleRef}
                  aria-label="Shamkumar Naicker"
                  className="type-hero relative"
                >
                  {TITLE_LINES.map((line, li) => (
                    <span key={line} aria-hidden="true" className="block whitespace-nowrap relative">
                      {li === 0 && (
                        <span className="absolute inset-0 z-10">{WEB_PATTERN}</span>
                      )}
                      {line.split('').map((ch, i) => (
                        <span
                          key={i}
                          className="hero-letter inline-block"
                          style={{
                            color: li === 0 ? SPIDER : NAICKER_COLOR,
                            WebkitTextStroke: li === 0 ? 'none' : `1px ${SPIDER}`,
                            textStroke: li === 0 ? 'none' : `1px ${SPIDER}`,
                          }}
                        >
                          {ch}
                        </span>
                      ))}
                    </span>
                  ))}
                </h1>
              </div>
              <p ref={leadRef} className="type-lead text-ink/70 font-medium max-w-[46ch] mt-1">
                Software developer &amp; MCA student building reliable web apps, clean APIs and AI workflows.
              </p>
              <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mt-6 pointer-events-auto">
                <a
                  href="#projects"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="min-h-[44px] type-button inline-flex items-center gap-4 px-7 py-3 text-spider hover:text-[#8c0a1e] underline decoration-spider/25 underline-offset-[6px] hover:underline-offset-[4px] hover:decoration-spider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider focus-visible:ring-offset-2 focus-visible:ring-offset-paper cursor-pointer"
                >
                  Explore Projects
                </a>
                <a
                  href="/Shamkumar_Naicker_Resume.pdf"
                  download
                  className="type-button inline-flex items-center gap-2 text-ink/70 hover:text-spider underline decoration-ink/25 underline-offset-[6px] hover:decoration-spider transition-colors duration-300 cursor-pointer"
                >
              <svg
                className="w-4 h-4 fill-current transition-transform group-hover:scale-110"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              RESUME.PDF
            </a>
            </div>
          </div>
          </div>
        </div>
        {hintVisible && canHover && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-2 bg-ink/90 text-paper border border-white/15 backdrop-blur-sm type-label px-4 py-2 rounded-full shadow-[0_8px_20px_rgba(14,13,18,0.25)]">
            <span className="w-1.5 h-1.5 rounded-full bg-spider motion-safe:animate-pulse" />
            Move cursor to unmask
          </div>
        )}
      </section>

      <section
        className="relative w-full h-[20vh] md:h-[30vh] bg-paper overflow-hidden flex items-center justify-center z-40"
        onMouseEnter={slowMarquee}
        onMouseLeave={resumeMarquee}
      >
        <div className="absolute w-[110vw] h-12 md:h-16 lg:h-20 bg-spider text-white border-y-[3px] border-ink rotate-[4deg] -translate-y-4 md:-translate-y-6 shadow-[0_10px_20px_rgba(0,0,0,0.4)] z-20 flex items-center overflow-hidden scale-105">
          <div ref={topTrackRef} className="flex items-center h-full w-max">
            {renderTrack()}
          </div>
        </div>
        <div className="absolute w-[110vw] h-12 md:h-16 lg:h-20 bg-ink text-spider border-y-[3px] border-spider rotate-[-4deg] translate-y-4 md:translate-y-6 shadow-[0_5px_15px_rgba(0,0,0,0.5)] z-10 flex items-center overflow-hidden scale-105" aria-hidden="true">
          <div ref={bottomTrackRef} className="flex items-center h-full w-max">
            {renderTrack()}
          </div>
        </div>
      </section>
    </Fragment>
  )
}
