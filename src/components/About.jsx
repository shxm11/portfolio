import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsap } from '../hooks/useGsap'
import HangingProfile from './HangingProfile'
import { Spider } from './ui/Spider'
import { Web } from './ui/Web'

const TECH = [
  'React',
  'Next.js',
  'Java',
  'Spring Boot',
  'Python',
  'Django',
  'PostgreSQL',
  'Docker',
  'LangChain',
  'LangGraph',
]

export default function About() {
  const sectionRef = useRef(null)
  const columnRef = useRef(null)
  const webLeftRef = useRef(null)
  const webRightRef = useRef(null)
  const eyebrowRef = useRef(null)
  const headingRef = useRef(null)
  const wrapRef = useRef(null)
  const frameRef = useRef(null)
  const paraRefs = useRef([])
  const pillRefs = useRef([])

  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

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

    const webLeftTween = gsap.to(webLeftRef.current, {
      rotation: 360,
      duration: 80,
      ease: 'none',
      repeat: -1,
      paused: true,
    })

    const webRightTween = gsap.to(webRightRef.current, {
      rotation: -360,
      duration: 100,
      ease: 'none',
      repeat: -1,
      paused: true,
    })

    const glowTween = gsap.fromTo(
      frameRef.current,
      { boxShadow: '0 0 10px rgba(127, 29, 29, 0.06)' },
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

const pillTweens = pillRefs.current.map((pill, i) =>
  gsap.to(pill, {
    y: -6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    duration: gsap.utils.random(1.6, 2.4),
    delay: gsap.utils.random(0, 0.8),
    paused: true,
  })
)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 65%',
        toggleActions: 'play none none none',
      },
      onComplete: () => {
        swingTween.play()
        webLeftTween.play()
        webRightTween.play()
        glowTween.play()
        pillTweens.forEach((t) => t.play())
      },
    })

    tl.fromTo(
      [webLeftRef.current, webRightRef.current],
      { y: -160, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'elastic.out(0.8, 0.5)',
        stagger: 0.15,
      }
    )

    tl.fromTo(
      eyebrowRef.current,
      { x: -50, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
      {
        x: 0,
        opacity: 1,
        clipPath: 'inset(0)',
        duration: 0.7,
        ease: 'power3.out',
      },
      '-=0.9'
    )

    tl.fromTo(
      headingRef.current,
      { y: 50, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
      {
        y: 0,
        opacity: 1,
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.9,
        ease: 'power3.out',
      }
    )

    tl.fromTo(
      wrapRef.current,
      { y: -800 },
      { y: 0, duration: 1.4, ease: 'elastic.out(1, 0.6)' },
      '-=0.4'
    )

    tl.fromTo(
      paraRefs.current,
      { y: 40, rotationX: -45, opacity: 0, transformOrigin: 'center bottom', transformPerspective: 1000 },
      {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'back.out(1.2)',
        stagger: 0.15,
      }
    )

tl.fromTo(
  pillRefs.current,
  { scale: 0.5, opacity: 0, y: 20 },
  {
    scale: 1,
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'back.out(1.5)',
    stagger: 0.1,
  }
)
  })

  return (
    <section
      id="about"
      className="section overflow-hidden"
      aria-labelledby="about-heading"
      ref={sectionRef}
    >
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-start">
          <div
            className="relative flex flex-col items-center"
            ref={columnRef}
          >
            <div ref={webLeftRef} className="absolute -top-16 -left-8 w-64 pointer-events-none origin-center">
              <Web className="w-full h-auto" opacity={0.18} />
            </div>
            <div ref={webRightRef} className="absolute -top-12 -right-8 w-56 pointer-events-none origin-center">
              <Web className="w-full h-auto" opacity={0.18} />
            </div>
            <HangingProfile wrapRef={wrapRef} frameRef={frameRef} />
          </div>

          <div className="space-y-6">
            <div ref={eyebrowRef} className="eyebrow">
              <Spider size="14" className="opacity-70" />
              ABOUT ME
            </div>
            <h2
              ref={headingRef}
              className="h2 italic leading-none"
              id="about-heading"
            >
              Crafting code with intention
            </h2>
            <p ref={(el) => (paraRefs.current[0] = el)}>
              I&rsquo;m a full-stack developer who treats every interface like a
              product&mdash;considered layout, intentional motion, and code
              that lasts. I enjoy the space where engineering meets editorial
              design.
            </p>
            <p ref={(el) => (paraRefs.current[1] = el)}>
              Currently focused on React, GSAP-driven experiences, and
              accessible, performant front-end systems. Always learning,
              always shipping.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              {TECH.map((tech, i) => {
                const ref = (el) => {
                  pillRefs.current[i] = el
                }
                return (
                  <span
                    key={tech}
                    ref={ref}
                    className="tech-pill cursor-default select-none rounded-full border border-blood/25 bg-paper px-4 py-1.5 text-[0.7rem] font-bold tracking-wider uppercase text-ink shadow-sm transition-[background-color,color,border-color,box-shadow] duration-300 ease-out hover:border-blood hover:bg-blood hover:text-paper hover:shadow-[0_6px_18px_rgba(127,29,29,0.25)]"
                  >
                    {tech}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
