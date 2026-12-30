import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
import standSpidey from '../assets/spydy_stand.webp'
gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: 'Football Academy Management System',
    description: 'Built and deployed a multi-module platform for a real football academy client — players, attendance, ratings, performance reports, fees and multi-branch operations — with JWT authentication and role-based access control.',
    tags: ['Next.js', 'Django', 'PostgreSQL', 'Docker'],
    url: null,
  },
  {
    title: 'Multi-Agent AI Travel Planner',
    description: 'Developing a multi-agent LLM application with specialized agents for transportation, accommodation, activities and budget estimation, orchestrated with LangGraph and destination-based personalization.',
    tags: ['Python', 'LangGraph', 'LangChain'],
    url: 'https://github.com/shxm11/multi-agent-travel-planner',
  },
  {
    title: 'DevPath AI',
    description: 'Developed a RESTful backend with a layered Controller–Service–Repository architecture, CRUD operations and an AI service that generates personalized technology learning recommendations.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    url: 'https://github.com/shxm11/springboot-software-engineer',
  },
  {
    title: 'DSA Visualizer',
    description: 'Built an interactive web app that animates linked lists, stacks, queues and binary search trees step by step, with playback controls, speed adjustment and input validation.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    url: 'https://github.com/shxm11/dsa-visualizer',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const bgWebRef = useRef(null)
  const standRef = useRef(null)
  const headingRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (prefersReduced) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(
          headingRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          '.project-item',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.4)' },
          '-=0.3'
        )
        .fromTo(
          standRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
          '-=0.4'
        )

      gsap.set(bgWebRef.current, { transformOrigin: 'top right' })
      gsap.to(bgWebRef.current, { rotation: 8, repeat: -1, yoyo: true, duration: 6, ease: 'sine.inOut' })
      gsap.to(bgWebRef.current, { scale: 1.1, opacity: 0.07, repeat: -1, yoyo: true, duration: 4, ease: 'sine.inOut' })
      gsap.to(standRef.current, { y: -10, repeat: -1, yoyo: true, duration: 2.5, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative w-full bg-white text-gray-900 py-16 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100">
      <div className="absolute top-0 right-0 pointer-events-none overflow-hidden z-0">
        <img ref={bgWebRef} src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] object-contain opacity-[0.04] mix-blend-multiply [translate:25%_-25%]" />
      </div>
      <div ref={standRef} className="absolute bottom-0 left-4 md:left-12 z-30 pointer-events-none">
        <img src={standSpidey} alt="Standing Spider-Man" loading="lazy" decoding="async" className="w-32 md:w-48 h-auto object-contain drop-shadow-2xl" />
      </div>
      <div ref={headingRef} className="flex flex-col items-center text-center mb-10 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2">Featured Works</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-gray-900" style={{ textShadow: '2px 2px 0px #fca5a5' }}>PROJECTS.</h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 z-10">
        {PROJECTS.map((project) => {
          const commonClass =
            'project-item group relative bg-gray-50/90 backdrop-blur-sm border border-gray-200 hover:border-[#a31515] p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_10px_25px_rgba(163,21,21,0.15)] hover:[translate:0_-4px]'
          const cardInner = (
            <>
              <div className="absolute top-0 left-0 w-full h-1 bg-[#a31515] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 group-hover:text-[#a31515] transition-colors duration-300">{project.title}</h3>
                  {project.url ? (
                    <svg className="w-5 h-5 shrink-0 text-gray-400 group-hover:text-[#a31515] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  ) : (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-gray-200 text-gray-600 rounded-md">Private repo</span>
                  )}
                </div>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-6">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200/60">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-gray-200 text-gray-600 group-hover:border-[#a31515]/30 group-hover:text-[#a31515] rounded-md transition-colors duration-300">{tag}</span>
                ))}
              </div>
            </>
          )
          return project.url ? (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${commonClass} cursor-pointer focus-visible:ring-2 focus-visible:ring-[#a31515] focus-visible:outline-none`}
            >
              {cardInner}
            </a>
          ) : (
            <div key={project.title} className={commonClass}>
              {cardInner}
            </div>
          )
        })}
      </div>
    </section>
  )
}
