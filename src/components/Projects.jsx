import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    no: '01',
    title: 'Football Academy Management System',
    kind: 'Client project',
    status: 'Ready to deploy · Private repo',
    role: 'Architecture, backend and frontend',
    problem:
      'A real football academy ran registrations, attendance ratings, fee payments and branch revenue on paper and spreadsheets. Each branch kept separate records, so the academy had no single view of how it was doing.',
    built: [
      'Multi-branch platform covering players, attendance, ratings, performance reports and fee collection in one place.',
      'JWT authentication with role-based access so admins, branches and coaches only see what they should.',
      'Containerised with Docker and ready to deploy for the client.',
    ],
    flow: ['Next.js client', 'Django REST API · JWT + RBAC', 'PostgreSQL'],
    stack: ['Next.js', 'Django', 'PostgreSQL', 'Docker', 'JWT', 'RBAC'],
    demo: null,
    demoLabel: null,
    url: null,
    linkLabel: null,
  },
  {
    no: '02',
    title: 'Multi-Agent AI Travel Planner',
    kind: 'AI engineering',
    status: 'In progress · Public repo',
    role: 'Agent design and orchestration',
    problem:
      'Planning a trip means juggling transport, stay, activities and a budget at the same time. Most people either overpay or miss something important.',
    built: [
      'LangGraph workflow that routes a destination request through specialist agents for transport, accommodation, activities and budget estimation.',
      'Budget-aware estimates combined into one personalised itinerary.',
      'Built to learn how multiple agents hand work to each other in practice.',
    ],
    flow: ['Destination request', 'LangGraph orchestrator', 'Transport · Stay · Activities · Budget agents', 'Personalised itinerary'],
    stack: ['Python', 'LangGraph', 'LangChain'],
    demo: null,
    demoLabel: null,
    url: 'https://github.com/shxm11/multi-agent-travel-planner',
    linkLabel: 'View code on GitHub',
  },
  {
    no: '03',
    title: 'DevPath AI',
    kind: 'Backend engineering',
    status: 'Public repo',
    role: 'REST API, data layer and AI integration',
    problem:
      'People starting out in tech often do not know which path to choose or what to learn next. Generic roadmaps rarely fit their background.',
    built: [
      'RESTful Spring Boot backend in a layered Controller → Service → Repository architecture with full CRUD.',
      'AI service that generates personalised technology learning recommendations.',
      'PostgreSQL persistence, packaged with Docker.',
    ],
    flow: ['Client request', 'REST controller', 'Service layer + AI recommendation', 'Repository → PostgreSQL'],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    demo: null,
    demoLabel: null,
    url: 'https://github.com/shxm11/springboot-software-engineer',
    linkLabel: 'View code on GitHub',
  },
  {
    no: '04',
    title: 'DSA Visualizer',
    kind: 'Learning tool',
    status: 'Live · Public repo',
    role: 'Visualisation logic and playback controls',
    problem:
      'Data structures click faster when you can watch them change step by step. A paragraph about reversing a linked list rarely has the same effect.',
    built: [
      'Step-by-step animations for linked lists, stacks, queues and binary search trees.',
      'Playback controls and adjustable speed so a teacher can pause at the exact step that matters.',
      'Input validation to keep demo inputs valid.',
    ],
    flow: ['User input + controls', 'JavaScript visualiser engine', 'DOM / CSS step playback'],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    demo: 'https://shxm11.github.io/dsa-visualizer/',
    demoLabel: 'Open live app',
    url: 'https://github.com/shxm11/dsa-visualizer',
    linkLabel: 'View code on GitHub',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const bgWebRef = useRef(null)
  const headingRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (prefersReduced) return

      gsap.fromTo(
        headingRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      sectionRef.current.querySelectorAll('.project-item').forEach((item) => {
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.set(bgWebRef.current, { transformOrigin: 'top right' })
      gsap.to(bgWebRef.current, { rotation: 8, repeat: -1, yoyo: true, duration: 6, ease: 'sine.inOut' })
      gsap.to(bgWebRef.current, { scale: 1.1, opacity: 0.07, repeat: -1, yoyo: true, duration: 4, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative w-full bg-paper text-ink py-16 overflow-hidden border-t border-ink/10">
      <div className="absolute top-0 right-0 pointer-events-none overflow-hidden z-0">
        <img ref={bgWebRef} src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] object-contain opacity-[0.04] mix-blend-multiply [translate:25%_-25%]" />
      </div>
      <div className="shell relative z-10 w-full">
        <div ref={headingRef} className="flex flex-col items-start text-left mb-10">
          <span className="type-label text-spider mb-2 flex items-center gap-2">
            <span className="text-ink/65">03</span>
            <span className="w-5 h-px bg-ink/25" />
            Selected Work
          </span>
          <h2 className="type-section text-ink">
            CASE FILES<span className="text-spider">.</span>
          </h2>
        </div>
        <div className="grid-12 z-10 w-full">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              id={`project-${project.no}`}
              className="project-item group relative col-span-4 md:col-span-6 scroll-mt-28 bg-white/80 backdrop-blur-sm border border-ink/15 hover:border-spider p-5 md:p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_10px_25px_rgba(14,13,18,0.22)] hover:[translate:0_-3px]"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-spider transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-spider">
                    {project.no}
                  </span>
                  <span className="type-tag text-ink/70 text-right leading-relaxed">
                    {project.kind}
                    <br />
                    <span className="text-spider">{project.status}</span>
                  </span>
                </div>
                <h3 className="font-display uppercase text-ink text-2xl leading-[1.02] tracking-tight text-balance mb-1.5">{project.title}</h3>
                <p className="type-small text-ink/70 font-medium mb-3">{project.role}</p>
                <p className="type-small text-ink/70 font-medium mb-3">{project.problem}</p>
                <ul className="flex flex-col gap-1.5 mb-4">
                  {project.built.map((line) => (
                    <li key={line} className="type-small text-ink/70 font-medium flex gap-2">
                      <span aria-hidden="true" className="mt-[7px] w-1.5 h-1.5 shrink-0 bg-spider" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-4">
                  <span className="type-tag text-spider">Flow</span>
                  <ol aria-label={`${project.title} architecture flow`} className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                    {project.flow.map((node, i) => (
                      <li key={node} className="flex items-center gap-1.5">
                        {i > 0 && (
                          <span aria-hidden="true" className="text-spider font-bold text-xs">
                            →
                          </span>
                        )}
                        <span className="type-tag px-2 py-1 bg-ink/5 border border-ink/15 text-ink/70 rounded-md">{node}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="pt-4 border-t border-ink/15 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.stack.map((tag) => (
                    <span key={tag} className="type-tag px-2 py-0.5 bg-white border border-ink/15 text-ink/70 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-button inline-flex items-center gap-1.5 text-spider hover:text-ink underline decoration-spider/40 underline-offset-4 hover:decoration-ink transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider focus-visible:ring-offset-2 focus-visible:ring-offset-paper rounded-sm"
                    >
                      {project.demoLabel}
                      <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-button inline-flex items-center gap-1.5 text-ink hover:text-spider underline decoration-ink/25 underline-offset-4 hover:decoration-spider transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider focus-visible:ring-offset-2 focus-visible:ring-offset-paper rounded-sm"
                    >
                      {project.linkLabel}
                      <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ) : (
                    <span className="type-tag px-2.5 py-1 bg-ink/10 text-ink/70 rounded-md">Private client repo</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
