import { useState, useEffect } from 'react'

const PROJECTS = [
  {
    no: '01',
    title: 'Football Academy Management System',
    status: 'Ready to deploy · Private repo',
    role: 'Architecture, backend and frontend',
    problem:
      'A real football academy ran registrations, attendance ratings, fee payments and branch revenue on paper and spreadsheets. Each branch kept separate records, so the academy had no single view of how it was doing.',
    built: [
      'Multi-branch platform covering players, attendance, ratings, performance reports and fee collection in one place.',
      'JWT authentication with role-based access so admins, branches and coaches only see what they should.',
      'Containerised with Docker and ready to deploy for the client.',
    ],
    stack: ['Next.js', 'Django', 'PostgreSQL', 'Docker', 'JWT', 'RBAC'],
    demo: null,
    demoLabel: null,
    url: null,
    linkLabel: null,
  },
  {
    no: '02',
    title: 'Multi-Agent AI Travel Planner',
    status: 'In progress · Public repo',
    role: 'Agent design and orchestration',
    problem:
      'Planning a trip means juggling transport, stay, activities and a budget at the same time. Most people either overpay or miss something important.',
    built: [
      'LangGraph workflow that routes a destination request through specialist agents for transport, accommodation, activities and budget estimation.',
      'Budget-aware estimates combined into one personalised itinerary.',
      'Built to learn how multiple agents hand work to each other in practice.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain'],
    demo: null,
    demoLabel: null,
    url: 'https://github.com/shxm11/multi-agent-travel-planner',
    linkLabel: 'View code on GitHub',
  },
  {
    no: '03',
    title: 'DevPath AI',
    status: 'Public repo',
    role: 'REST API, data layer and AI integration',
    problem:
      'People starting out in tech often do not know which path to choose or what to learn next. Generic roadmaps rarely fit their background.',
    built: [
      'RESTful Spring Boot backend in a layered Controller → Service → Repository architecture with full CRUD.',
      'AI service that generates personalised technology learning recommendations.',
      'PostgreSQL persistence, packaged with Docker.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    demo: null,
    demoLabel: null,
    url: 'https://github.com/shxm11/springboot-software-engineer',
    linkLabel: 'View code on GitHub',
  },
  {
    no: '04',
    title: 'DSA Visualizer',
    status: 'Live · Public repo',
    role: 'Visualisation logic and playback controls',
    problem:
      'Data structures click faster when you can watch them change step by step. A paragraph about reversing a linked list rarely has the same effect.',
    built: [
      'Step-by-step animations for linked lists, stacks, queues and binary search trees.',
      'Playback controls and adjustable speed so a teacher can pause at the exact step that matters.',
      'Input validation to keep demo inputs valid.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    demo: 'https://shxm11.github.io/dsa-visualizer/',
    demoLabel: 'Open live app',
    url: 'https://github.com/shxm11/dsa-visualizer',
    linkLabel: 'View code on GitHub',
  },
]

const CREAM = '#F2EEE6'
const DARK = '#141318'

const ExternalLink = () => (
  <svg
    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)

const useMedia = (query) => {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = () => setMatch(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])
  return match
}

function CaseSpread({ project, index }) {
  const isDark = index % 2 === 1
  const mobile = useMedia('(max-width: 767px)')
  const [showBuilt, setShowBuilt] = useState(false)
  const nextColor = isDark ? CREAM : DARK

  return (
    <article
      key={project.title}
      id={`project-${project.no}`}
      className={`scroll-mt-[100px] relative w-full pt-16 pb-24 ${isDark ? 'bg-[#141318] text-white' : 'bg-[#F2EEE6] text-ink'}`}
    >
      <div className="shell relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[64px] items-start">
          <div className="md:order-1">
            <span className="type-label text-spider mb-3 block">{project.no}</span>
            <h1
              className="font-display uppercase text-[clamp(40px,4.5vw,72px)] leading-[0.95] tracking-tight mb-4 max-w-full [overflow-wrap:anywhere]"
            >
              {project.title}
            </h1>
            <span className={`type-tag ${isDark ? 'text-white' : 'text-spider'}`}>{project.status}</span>
            <p className={`type-small ${isDark ? 'text-white/90' : 'text-ink/80'} font-medium mt-3 max-w-[46ch]`}>
              {project.role}
            </p>
          </div>
          <div className="md:order-2">
            <p className={`type-body ${isDark ? 'text-white/90' : 'text-ink/80'} font-medium mb-8 max-w-[48ch]`}>
              {project.problem}
            </p>
            <button
              onClick={() => setShowBuilt(!showBuilt)}
              className="type-button inline-flex items-center gap-2 text-spider hover:text-ink underline decoration-transparent hover:decoration-spider underline-offset-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm mb-6"
            >
              {showBuilt ? 'Hide case' : 'Read the case'}
            </button>
            {showBuilt && (
              <ul className="mt-6 mb-10 flex flex-col gap-3">
                {project.built.map((line, i) => (
                  <li key={i} className={`type-small ${isDark ? 'text-white/90' : 'text-ink/80'} font-medium flex gap-2 items-start`}>
                    <span className="w-1.5 h-1.5 shrink-0 bg-spider rounded-full mt-[7px] flex-shrink-0" />
                    {line}
                  </li>
                ))}
              </ul>
            )}
            <div className="mb-6">
              <span className="type-label text-spider mb-2 block">Tech</span>
              <p className={`type-small ${isDark ? 'text-white/80' : 'text-ink/70'} font-medium`}>
                {project.stack.join(', ')}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-button inline-flex items-center gap-2 text-spider hover:text-ink underline decoration-spider/40 hover:decoration-ink transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm"
                >
                  {project.demoLabel}
                  <ExternalLink />
                </a>
              )}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`type-button inline-flex items-center gap-2 ${isDark ? 'text-spider' : 'text-ink'} hover:text-spider underline decoration-${isDark ? 'spider' : 'ink'}/25 hover:decoration-spider transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider rounded-sm`}
                >
                  {project.linkLabel}
                  <ExternalLink />
                </a>
              )}
              {!project.demo && !project.url && (
                <span className={`type-tag ${isDark ? 'text-white/70' : 'text-ink/70'}`}>Private client repo</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {index < PROJECTS.length - 1 && (
        <svg className="w-full h-[60px] block" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0 L100 50 L100 100 Z" fill={nextColor} />
        </svg>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative w-full text-ink overflow-hidden">
      <div className="shell relative z-10 mb-16">
        <span className="type-label text-spider mb-2 block">03</span>
        <h2 className="type-section text-ink mb-2">CASE FILES<span className="text-spider">.</span></h2>
      </div>
      {PROJECTS.map((project, index) => (
        <CaseSpread key={project.title} project={project} index={index} />
      ))}
    </section>
  )
}
