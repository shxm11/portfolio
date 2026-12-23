import { useRef } from 'react'
import gsap from 'gsap'
import { useGsap } from '../hooks/useGsap'
import HangingProfile from './HangingProfile'
import { Spider } from './ui/Spider'
import { Web } from './ui/Web'

const TECH = [
  'React',
  'Tailwind CSS',
  'GSAP',
  'ScrollTrigger',
  'Node.js',
  'TypeScript',
  'Next.js',
  'Figma',
]

export default function About() {
  const columnRef = useRef(null)
  const headingRef = useRef(null)
  const paraRefs = useRef([])
  const pillRefs = useRef([])

  useGsap(() => {
    // Scroll-triggered entrance reveals
    gsap.fromTo(
      headingRef.current,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0)',
        duration: 1.2,
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    gsap.fromTo(
      paraRefs.current,
      { rotationX: 45, opacity: 0 },
      {
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: 'sine.inOut',
        stagger: 0.25,
        scrollTrigger: {
          trigger: paraRefs.current[0],
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    gsap.fromTo(
      pillRefs.current,
      { scale: 0.7, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(1.4)',
        stagger: 0.08,
        scrollTrigger: {
          trigger: pillRefs.current[0],
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Ambient floating motion for pills — sine.inOut continuous
    pillRefs.current.forEach((pill, i) => {
      gsap.to(pill, {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 3 + i * 0.6,
        ease: 'sine.inOut',
        delay: i * 0.5,
      })
    })
  })

  return (
    <section
      id="about"
      className="section overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="relative flex flex-col items-center" ref={columnRef}>
            <Web className="absolute -top-16 -left-8 w-64 opacity-20" />
            <Web className="absolute -top-12 -right-8 w-56 opacity-12 -rotate-60" />
            <HangingProfile triggerRef={columnRef} />
          </div>

          <div className="space-y-6">
            <div className="eyebrow">
              <Spider size="14" className="opacity-70" />
              ABOUT ME
            </div>
            <h2
              ref={headingRef}
              className="h2 italic leading-none clip-reveal"
              id="about-heading"
            >
              Crafting code with intention
            </h2>
            <p ref={(el) => (paraRefs.current[0] = el)} className="reveal-3d">
              I&rsquo;m a full-stack developer who treats every interface like a
              product&mdash;considered layout, intentional motion, and code
              that lasts. I enjoy the space where engineering meets editorial
              design.
            </p>
            <p ref={(el) => (paraRefs.current[1] = el)} className="reveal-3d">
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
                    className="rounded-none border border-line bg-paper/80 px-3 py-1 text-xs font-medium tracking-wide uppercase backdrop-blur"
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
