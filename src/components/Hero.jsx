import { useEffect, useLayoutEffect, useRef, Fragment } from 'react'
import gsap from 'gsap'
import bottomLayer from '../assets/hero-unmasked.webp'
import topMask from '../assets/hero-mask.webp'
import webImg from '../assets/web1.webp'
import spiderImg from '../assets/spydy.webp'

const MARQUEE_ITEMS = ['FRONTEND DEVELOPMENT', 'UI/UX DESIGN', 'GSAP ANIMATIONS', 'REACT NATIVE', 'FULL STACK ENGINEER']

export default function Hero() {
  const heroRef = useRef(null)
  const maskRef = useRef(null)
  const websRef = useRef(null)
  const eyebrowRef = useRef(null)
  const titleRef = useRef(null)
  const ctaRef = useRef(null)
  const topTrackRef = useRef(null)
  const bottomTrackRef = useRef(null)
  const topMarqueeTween = useRef(null)
  const bottomMarqueeTween = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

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
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        gsap.set(bottomTrackRef.current, { x: '-50%' })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } })
      tl.fromTo(
        websRef.current.children,
        { opacity: 0, scale: 0.5 },
        { opacity: 0.5, scale: 1, duration: 2, stagger: 0.4, ease: 'power3.out' }
      )
      tl.fromTo(
        eyebrowRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 },
        '-=1.5'
      )
      tl.fromTo(
        titleRef.current,
        { x: -150, opacity: 0, skewX: -15 },
        { x: 0, opacity: 1, skewX: 0, duration: 1.2 },
        '-=1.0'
      )
      tl.fromTo(
        ctaRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(2)' },
        '-=0.8'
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
          <div key={copy} className="flex items-center h-full shrink-0">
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
      <section ref={heroRef} className="relative w-full h-screen overflow-hidden flex items-center justify-center cursor-crosshair">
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
        <div className="absolute top-1/2 -translate-y-1/2 left-6 md:left-12 lg:left-24 z-30 flex flex-col gap-3 pointer-events-none drop-shadow-md max-w-lg w-full">
          <span ref={eyebrowRef} className="text-[#a31515] font-bold uppercase text-xs md:text-sm tracking-[0.2em]">
            Your Friendly Neighborhood Engineer
          </span>
          <h1
            ref={titleRef}
            className="text-gray-900 text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none italic uppercase"
            style={{ textShadow: '4px 4px 0px #ef4444, 7px 7px 0px #a31515' }}
          >
            SHAMKUMAR<br /> NAICKER.
          </h1>
          <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mt-6 pointer-events-auto">
            <button
              type="button"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative overflow-hidden bg-[#a31515] hover:bg-[#7a0f0f] text-white px-8 py-3 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 hover:[translate:0_-4px] hover:shadow-[0_10px_20px_rgba(163,21,21,0.4)] cursor-pointer uppercase border border-[#a31515]"
            >
              Explore Projects
            </button>
            <a
              href="/Shamkumar_Naicker_Resume.pdf"
              download
              className="flex items-center gap-2 text-white bg-gray-900 hover:bg-black px-6 py-3 rounded-lg font-bold transition-all duration-300 cursor-pointer hover:[translate:0_-4px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)] uppercase text-sm group"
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
      </section>

      <section
        className="relative w-full h-[20vh] md:h-[30vh] bg-white overflow-hidden flex items-center justify-center z-40"
        onMouseEnter={slowMarquee}
        onMouseLeave={resumeMarquee}
      >
        <div className="absolute w-[110vw] h-12 md:h-16 lg:h-20 bg-[#a31515] text-white border-y-[3px] border-black rotate-[4deg] -translate-y-4 md:-translate-y-6 shadow-[0_10px_20px_rgba(0,0,0,0.4)] z-20 flex items-center overflow-hidden scale-105">
          <div ref={topTrackRef} className="flex items-center h-full w-max">
            {renderTrack()}
          </div>
        </div>
        <div className="absolute w-[110vw] h-12 md:h-16 lg:h-20 bg-[#111111] text-[#a31515] border-y-[3px] border-[#a31515] rotate-[-4deg] translate-y-4 md:translate-y-6 shadow-[0_5px_15px_rgba(0,0,0,0.5)] z-10 flex items-center overflow-hidden scale-105">
          <div ref={bottomTrackRef} className="flex items-center h-full w-max">
            {renderTrack()}
          </div>
        </div>
      </section>
    </Fragment>
  )
}
