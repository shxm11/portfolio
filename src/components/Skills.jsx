import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
gsap.registerPlugin(ScrollTrigger)

const CASE_FILES = [
  { no: '01', name: 'Football Academy' },
  { no: '02', name: 'Travel Planner' },
  { no: '03', name: 'DevPath AI' },
  { no: '04', name: 'DSA Visualizer' },
]

const LAYERS = [
  {
    layer: 'Languages',
    skills: [
      { name: 'Java', projects: ['03'] },
      { name: 'Python', projects: ['01', '02'] },
      { name: 'SQL', projects: ['01', '03'] },
      { name: 'JavaScript', projects: ['01', '04'] },
      { name: 'TypeScript', projects: [] },
      { name: 'C', projects: [] },
      { name: 'C++', projects: [] },
    ],
  },
  {
    layer: 'Backend',
    skills: [
      { name: 'Spring Boot', projects: ['03'] },
      { name: 'Spring Data JPA', projects: ['03'] },
      { name: 'Django', projects: ['01'] },
      { name: 'Django Ninja', projects: [] },
      { name: 'REST APIs', projects: ['01', '03'] },
      { name: 'JWT Authentication', projects: ['01'] },
      { name: 'RBAC', projects: ['01'] },
    ],
  },
  {
    layer: 'Frontend',
    skills: [
      { name: 'React.js', projects: ['01'] },
      { name: 'Next.js', projects: ['01'] },
      { name: 'HTML5', projects: ['04'] },
      { name: 'CSS3', projects: ['04'] },
      { name: 'Tailwind CSS', projects: [] },
    ],
  },
  {
    layer: 'Databases',
    skills: [
      { name: 'PostgreSQL', projects: ['01', '03'] },
      { name: 'MySQL', projects: [] },
      { name: 'MongoDB', projects: [] },
    ],
  },
  {
    layer: 'DevOps & Tools',
    skills: [
      { name: 'Docker', projects: ['01', '03'] },
      { name: 'Docker Compose', projects: [] },
      { name: 'Git', projects: [] },
      { name: 'GitHub', projects: [] },
      { name: 'Postman', projects: [] },
      { name: 'IntelliJ IDEA', projects: [] },
      { name: 'VS Code', projects: [] },
    ],
  },
  {
    layer: 'AI & Agentic AI',
    skills: [
      { name: 'LangChain', projects: ['02'] },
      { name: 'LangGraph', projects: ['02'] },
      { name: 'Multi-Agent Systems', projects: ['02'] },
      { name: 'LLM Integration', projects: ['02', '03'] },
      { name: 'RAG', projects: [] },
    ],
  },
]

export default function Skills() {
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

      sectionRef.current.querySelectorAll('.skill-group').forEach((group) => {
        gsap.fromTo(
          group,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.to(bgWebRef.current, { scale: 1.05, opacity: 0.06, repeat: -1, yoyo: true, duration: 5, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative w-full bg-paper text-ink py-16 overflow-hidden border-t border-ink/10">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
        <img ref={bgWebRef} src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] object-contain opacity-[0.04] mix-blend-multiply" />
      </div>
      <div className="shell relative z-10 w-full">
        <div ref={headingRef} className="flex flex-col items-start text-left mb-8">
          <span className="type-label text-spider mb-2 flex items-center gap-2">
            <span className="text-ink/65">02</span>
            <span className="w-5 h-px bg-ink/25" />
            Stack, mapped to the work
          </span>
          <h2 className="type-section text-ink">
            THE ARSENAL<span className="text-spider">.</span>
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-1.5 type-tag text-ink/70">
          <span className="text-spider">Case files</span>
          {CASE_FILES.map((item) => (
            <a
              key={item.no}
              href={`#project-${item.no}`}
              className="underline decoration-ink/20 underline-offset-4 hover:text-spider hover:decoration-spider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm"
            >
              {item.no} {item.name}
            </a>
          ))}
        </div>

        {LAYERS.map((group) => (
          <div key={group.layer} className="skill-group grid-12 gap-y-3 border-t-2 border-ink pt-5 pb-8 last:pb-0">
            <div className="col-span-4 md:col-span-3">
              <h3 className="font-display uppercase text-ink text-2xl md:text-3xl leading-none tracking-tight">{group.layer}</h3>
            </div>
            <ul className="col-span-4 md:col-span-9 flex flex-wrap items-start gap-x-7 gap-y-3.5">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-baseline gap-1.5 border-b border-ink/20 hover:border-spider pb-1 transition-colors duration-200"
                >
                  <span className="text-base md:text-lg font-bold text-ink leading-tight">{skill.name}</span>
                  {skill.projects.map((code) => (
                    <a
                      key={code}
                      href={`#project-${code}`}
                      aria-label={`See case file ${code} using ${skill.name}`}
                      className="type-tag text-spider hover:text-ink underline decoration-transparent hover:decoration-spider underline-offset-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm"
                    >
                      [{code}]
                    </a>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
