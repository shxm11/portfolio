import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
import spiderHangImg from '../assets/spydy_hang.webp'
import javaIcon from '../assets/skills/java.svg'
import pythonIcon from '../assets/skills/python.svg'
import javascriptIcon from '../assets/skills/javascript.svg'
import typescriptIcon from '../assets/skills/typescript.svg'
import cIcon from '../assets/skills/c.svg'
import cppIcon from '../assets/skills/cpp.svg'
import springIcon from '../assets/skills/spring.svg'
import djangoIcon from '../assets/skills/django.svg'
import reactIcon from '../assets/skills/react.svg'
import nextjsIcon from '../assets/skills/nextjs.svg'
import html5Icon from '../assets/skills/html5.svg'
import css3Icon from '../assets/skills/css3.svg'
import tailwindIcon from '../assets/skills/tailwindcss.svg'
import postgresqlIcon from '../assets/skills/postgresql.svg'
import mysqlIcon from '../assets/skills/mysql.svg'
import mongodbIcon from '../assets/skills/mongodb.svg'
import dockerIcon from '../assets/skills/docker.svg'
import gitIcon from '../assets/skills/git.svg'
import githubIcon from '../assets/skills/github.svg'
import postmanIcon from '../assets/skills/postman.svg'
import intellijIcon from '../assets/skills/intellij.svg'
import vscodeIcon from '../assets/skills/vscode.svg'
gsap.registerPlugin(ScrollTrigger)

const CASE_FILES = [
  { no: '01', name: 'Football Academy' },
  { no: '02', name: 'Travel Planner' },
  { no: '03', name: 'DevPath AI' },
  { no: '04', name: 'DSA Visualizer' },
]

const ICONS = {
  Java: javaIcon,
  Python: pythonIcon,
  JavaScript: javascriptIcon,
  TypeScript: typescriptIcon,
  C: cIcon,
  'C++': cppIcon,
  'Spring Boot': springIcon,
  Django: djangoIcon,
  'React.js': reactIcon,
  'Next.js': nextjsIcon,
  HTML5: html5Icon,
  CSS3: css3Icon,
  'Tailwind CSS': tailwindIcon,
  PostgreSQL: postgresqlIcon,
  MySQL: mysqlIcon,
  MongoDB: mongodbIcon,
  Docker: dockerIcon,
  'Docker Compose': dockerIcon,
  Git: gitIcon,
  GitHub: githubIcon,
  Postman: postmanIcon,
  'IntelliJ IDEA': intellijIcon,
  'VS Code': vscodeIcon,
}

const glyphProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  className: 'w-9 h-9 md:w-10 md:h-10',
}

const GLYPHS = {
  SQL: (
    <svg {...glyphProps}>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      <path d="M4.5 11.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
    </svg>
  ),
  'Spring Data JPA': (
    <svg {...glyphProps}>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
      <path d="M4 12l8 4.5 8-4.5" />
      <path d="M4 16.5L12 21l8-4.5" />
    </svg>
  ),
  'Django Ninja': (
    <svg {...glyphProps}>
      <path d="M12 3l2.2 5.6L20 11l-5.8 2.4L12 19l-2.2-5.6L4 11l5.8-2.4L12 3z" />
      <circle cx="12" cy="11" r="1.6" />
    </svg>
  ),
  'REST APIs': (
    <svg {...glyphProps}>
      <path d="M8 7l-4 5 4 5" />
      <path d="M16 7l4 5-4 5" />
      <path d="M13.5 5l-3 14" />
    </svg>
  ),
  'JWT Authentication': (
    <svg {...glyphProps}>
      <circle cx="7.5" cy="14.5" r="3.5" />
      <path d="M10 12l8.5-8.5" />
      <path d="M15.5 6.5L18 9" />
      <path d="M18 4l3 3" />
    </svg>
  ),
  RBAC: (
    <svg {...glyphProps}>
      <path d="M12 3l7 2.5v5.2c0 4.4-2.9 8.2-7 9.8-4.1-1.6-7-5.4-7-9.8V5.5L12 3z" />
      <circle cx="12" cy="10.5" r="2" />
      <path d="M8.8 16c.6-1.7 1.8-2.5 3.2-2.5s2.6.8 3.2 2.5" />
    </svg>
  ),
  LangChain: (
    <svg {...glyphProps}>
      <path d="M10 14a4 4 0 010-5.7l2.3-2.3a4 4 0 015.7 5.7l-1.3 1.3" />
      <path d="M14 10a4 4 0 010 5.7l-2.3 2.3a4 4 0 01-5.7-5.7l1.3-1.3" />
    </svg>
  ),
  LangGraph: (
    <svg {...glyphProps}>
      <circle cx="5" cy="12" r="2.2" />
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="12" cy="18.5" r="2.2" />
      <circle cx="19" cy="12" r="2.2" />
      <path d="M7 10.8l3.1-3.4" />
      <path d="M7 13.2l3.1 3.4" />
      <path d="M14 7.2l2.9 3" />
      <path d="M14 16.8l2.9-3" />
    </svg>
  ),
  'Multi-Agent Systems': (
    <svg {...glyphProps}>
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="5.5" cy="17" r="2.2" />
      <circle cx="18.5" cy="17" r="2.2" />
      <path d="M10.6 7.4L6.9 15" />
      <path d="M13.4 7.4l3.7 7.6" />
      <path d="M7.7 17h8.6" />
    </svg>
  ),
  'LLM Integration': (
    <svg {...glyphProps}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
      <path d="M10 12h4" />
    </svg>
  ),
  RAG: (
    <svg {...glyphProps}>
      <path d="M6 3h8l4 4v14H6V3z" />
      <path d="M14 3v4h4" />
      <circle cx="11.5" cy="13.5" r="2.8" />
      <path d="M13.6 15.6L16 18" />
    </svg>
  ),
}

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
  const hangRef = useRef(null)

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

      gsap.to(hangRef.current, { rotation: 5, transformOrigin: 'top center', repeat: -1, yoyo: true, duration: 3.2, ease: 'sine.inOut' })
      gsap.to(bgWebRef.current, { scale: 1.05, opacity: 0.06, repeat: -1, yoyo: true, duration: 5, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative w-full bg-paper text-ink py-16 overflow-hidden border-t border-ink/10">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
        <img ref={bgWebRef} src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] object-contain opacity-[0.04] mix-blend-multiply" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden min-[1900px]:block">
        <div className="relative mx-auto h-full w-full max-w-[1360px]">
          <div ref={hangRef} className="absolute top-0 left-full ml-6 origin-top">
            <div className="flex flex-col items-center pointer-events-none">
              <div className="w-[2px] h-24 bg-gradient-to-b from-transparent to-ink/40 opacity-60" />
              <img
                src={spiderHangImg}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-40 h-auto object-contain drop-shadow-lg -mt-2"
              />
            </div>
          </div>
        </div>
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

        <div className="flex flex-col">
          {LAYERS.map((group) => (
            <div key={group.layer} className="skill-group border-t-2 border-ink pt-6 pb-9 last:pb-0">
              <div className="flex items-baseline gap-4 mb-5">
                <h3 className="font-display uppercase text-ink text-xl md:text-2xl leading-none tracking-tight shrink-0">
                  {group.layer}<span className="text-spider">.</span>
                </h3>
                <span aria-hidden="true" className="flex-1 h-px bg-ink/15" />
                <span className="type-tag text-ink/50 shrink-0">{String(group.skills.length).padStart(2, '0')} skills</span>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="skill-tile group relative flex flex-col items-center justify-center gap-3 min-h-[7.25rem] md:min-h-[8.25rem] px-3 py-5 bg-white/80 border border-ink/15 rounded-xl text-center transition-all duration-300 hover:border-spider hover:shadow-[0_10px_25px_rgba(14,13,18,0.18)] hover:[translate:0_-3px]"
                  >
                    {skill.projects.length > 0 && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                        {skill.projects.map((code) => (
                          <a
                            key={code}
                            href={`#project-${code}`}
                            aria-label={`See case file ${code} using ${skill.name}`}
                            className="type-tag text-spider hover:text-ink underline decoration-transparent hover:decoration-spider underline-offset-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm"
                          >
                            [{code}]
                          </a>
                        ))}
                      </div>
                    )}
                    {ICONS[skill.name] ? (
                      <img
                        src={ICONS[skill.name]}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="w-9 h-9 md:w-10 md:h-10 object-contain pointer-events-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-ink/75 group-hover:text-spider transition-colors duration-300 pointer-events-none">
                        {GLYPHS[skill.name]}
                      </span>
                    )}
                    <span className="type-tag text-ink/70 group-hover:text-ink transition-colors duration-300 leading-snug">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
