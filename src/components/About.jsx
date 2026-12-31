import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
import profileImg from '../assets/profile.webp'
gsap.registerPlugin(ScrollTrigger)

const BIO = [
  "I'm Shamkumar — a developer who learns by building. I like to understand a problem properly before writing code, because the first solution is rarely the one that ships.",
  'That habit took me from a BCA into an MCA, and from coursework into real work: a management platform for a real client, a REST API for learning paths, and a multi-agent travel planner. I care about clean APIs, access control and software that still works after the demo.',
  "Right now I'm going deeper into backend engineering and agentic AI — Spring Boot, Django, LangGraph, and the messy parts in between.",
]

export default function About() {
  const sectionRef = useRef(null)
  const leftWebRef = useRef(null)
  const rightWebRef = useRef(null)
  const eyebrowRef = useRef(null)
  const headingRef = useRef(null)
  const paragraphsRef = useRef(null)
  const hangingGroupRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (prefersReduced) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom center',
          toggleActions: 'play none none reverse',
        },
      })

      tl.fromTo(
        [leftWebRef.current, rightWebRef.current],
        { y: -600, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: 'elastic.out(0.8, 0.4)', stagger: 0.3 }
      )
      tl.fromTo(
        eyebrowRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=1.4'
      )
      tl.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=1.0'
      )
      tl.fromTo(
        hangingGroupRef.current,
        { y: -500, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.6, ease: 'elastic.out(0.7, 0.45)' },
        '-=0.8'
      )
      tl.fromTo(
        paragraphsRef.current.children,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' },
        '-=0.7'
      )

      gsap.to('.bg-web-left', { rotation: 360, transformOrigin: 'center center', repeat: -1, duration: 70, ease: 'linear' })
      gsap.to('.bg-web-right', { rotation: -360, transformOrigin: 'center center', repeat: -1, duration: 90, ease: 'linear' })
      gsap.to(hangingGroupRef.current, { rotation: 2.5, transformOrigin: 'top center', yoyo: true, repeat: -1, duration: 3.2, ease: 'sine.inOut', delay: 2.2 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative w-full min-h-screen bg-paper2 text-ink py-24 flex items-center justify-center overflow-hidden">
      <div ref={leftWebRef} className="absolute top-[-50px] left-[-5%] md:left-[2%] flex flex-col items-center pointer-events-none z-0">
        <div className="w-[1px] h-[250px] md:h-[350px] bg-gradient-to-b from-transparent to-ink/20" />
        <img src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="bg-web-left w-64 h-64 md:w-96 md:h-96 object-contain -mt-12 opacity-[0.12] mix-blend-multiply" />
      </div>
      <div ref={rightWebRef} className="absolute top-[-50px] right-[-5%] md:right-[2%] flex flex-col items-center pointer-events-none z-0">
        <div className="w-[1px] h-[200px] md:h-[300px] bg-gradient-to-b from-transparent to-ink/20" />
        <img src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="bg-web-right w-56 h-56 md:w-80 md:h-80 object-contain -mt-10 opacity-[0.12] mix-blend-multiply" />
      </div>
      <div className="shell grid-12 gap-y-12 items-center lg:items-start z-10 relative">
        <div className="col-span-4 md:col-span-10 lg:col-span-7 flex flex-col relative z-20 order-2 lg:order-1">
          <span ref={eyebrowRef} className="type-label text-spider mb-3 flex items-center gap-2">
            <span className="text-ink/65">01</span>
            <span className="w-5 h-px bg-ink/25" />
            Behind the Mask
          </span>
          <h2 ref={headingRef} className="type-section text-ink mb-6">
            I LEARN BY BUILDING<span className="text-spider">.</span>
          </h2>
          <div ref={paragraphsRef} className="flex flex-col gap-5 type-lead text-ink/70 max-w-[62ch] font-medium">
            {BIO.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="col-span-4 md:col-span-10 lg:col-span-5 relative flex justify-center items-start min-h-[380px] md:min-h-[550px] w-full order-1 lg:order-2">
          <div ref={hangingGroupRef} className="flex flex-col items-center z-30 group">
            <div className="w-[2px] h-[200px] md:h-[350px] bg-gradient-to-b from-transparent via-spider/60 to-spider" />
            <div className="glow-frame relative w-64 h-64 md:w-[340px] md:h-[340px] rounded-full border-[6px] border-spider p-2 bg-white shadow-2xl transition-transform duration-500 group-hover:scale-105">
              <img src={profileImg} alt="Shamkumar Naicker Profile" loading="lazy" decoding="async" className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
