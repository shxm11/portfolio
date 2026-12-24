import { useRef } from 'react'
import gsap from 'gsap'
import { useGsap, EASE, revealText, revealStagger, floatNode } from '../hooks/useMotion'
import SpiderWebBackground from './ui/SpiderWebBackground'

const PROJECTS = [
  {
    title: 'Nova Ledger',
    desc: 'Finance dashboard with real-time data visualization, built for scale and clarity.',
    tech: ['React', 'D3', 'Node.js'],
    accent: '#7f1d1d',
  },
  {
    title: 'Oolite',
    desc: 'E-commerce storefront featuring GSAP-driven product transitions and a custom checkout flow.',
    tech: ['Next.js', 'Tailwind', 'Stripe'],
    accent: '#0a0a0a',
  },
  {
    title: 'Aether',
    desc: 'Immersive editorial experience for a creative studio, with scroll-synced cinematic motion.',
    tech: ['React', 'GSAP', 'ScrollTrigger'],
    accent: '#b91c1c',
  },
  {
    title: 'Flux',
    desc: 'Collaborative design tool prototype with multi-user canvas and live presence.',
    tech: ['TypeScript', 'WebSockets', 'Canvas'],
    accent: '#7f1d1d',
  },
  {
    title: 'Mesa',
    desc: 'Hospitality brand identity and booking system with a refined editorial aesthetic.',
    tech: ['React', 'Tailwind', 'Figma'],
    accent: '#0a0a0a',
  },
  {
    title: 'Kiosk',
    desc: 'Interactive museum installation combining generative visuals with physical input.',
    tech: ['React', 'p5.js', 'Node.js'],
    accent: '#b91c1c',
  },
]

export default function Work() {
  const headingRef = useRef(null)
  const eyebrowRef = useRef(null)
  const btnRef = useRef(null)
  const cardRefs = useRef([])

  useGsap(() => {
    // Section entrance — staggered reveals on scroll
    revealText(eyebrowRef.current, { duration: 1, delay: 0.1 })
    revealText(headingRef.current, { duration: 1.2, delay: 0.25 })
    revealStagger(
      [btnRef.current],
      { duration: 0.7, delay: 0.45, from: { opacity: 0, y: 18 } }
    )

    // Staggered card reveals on scroll
    gsap.fromTo(
      cardRefs.current,
      { opacity: 0, y: 30, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: EASE.sine,
        stagger: 0.12,
        scrollTrigger: {
          trigger: cardRefs.current[0],
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Ambient float on each card image
    cardRefs.current.forEach((card, i) => {
      const img = card.querySelector('svg')
      if (img) {
        floatNode(img, { duration: 5 + i * 0.8, delay: i * 0.4, y: -10 })
      }
    })
  })

  return (
    <section id="work" className="section relative overflow-hidden" aria-labelledby="work-heading">
      <SpiderWebBackground />
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
          <div>
            <div ref={eyebrowRef} className="eyebrow mb-2">SELECTED WORK</div>
            <h2 ref={headingRef} id="work-heading" className="h2">
              Things I&rsquo;ve built
            </h2>
          </div>
          <a
            ref={btnRef}
            href="#contact"
            className="btn btn-outline self-start lg:self-center"
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2, ease: EASE.sine })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2, ease: EASE.sine })}
          >
            New project
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-3" data-work>
          {PROJECTS.map((project, i) => {
            const ref = (el) => {
              cardRefs.current[i] = el
            }
            return (
              <article
                key={project.title}
                ref={ref}
                className="work-card group relative overflow-hidden rounded-none border border-line bg-paper hover:border-blood/50 transition-colors"
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, { y: -6, duration: 0.3, ease: EASE.sine })
                  gsap.to(e.currentTarget.querySelector('.group-hover\\:bg-blood\\/5'), {
                    opacity: 1,
                    duration: 0.5,
                    ease: EASE.sine,
                  })
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: EASE.sine })
                  gsap.to(e.currentTarget.querySelector('.group-hover\\:bg-blood\\/5'), {
                    opacity: 0,
                    duration: 0.5,
                    ease: EASE.sine,
                  })
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 800 600"
                    preserveAspectRatio="xMidYMid slice"
                    style={{ background: project.accent }}
                  >
                    <defs>
                      <radialGradient id={`g${i}`} cx="40%" cy="30%" r="60%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0.05" />
                      </radialGradient>
                    </defs>
                    <rect width="800" height="600" fill="url(#g{i})" />
                    <circle
                      cx={100 + i * 130}
                      cy={200}
                      r={180}
                      fill="#0a0a0a"
                      fillOpacity="0.35"
                    />
                    <circle
                      cx={600 - i * 90}
                      cy={420}
                      r={140}
                      fill="#7f1d1d"
                      fillOpacity="0.25"
                    />
                    <path
                      d={`M${60 + i * 40} 100 Q400 ${50 + i * 20} 740 140`}
                      fill="none"
                      stroke="#0a0a0a"
                      strokeWidth="3"
                      strokeOpacity="0.3"
                    />
                  </svg>
                  <div className="absolute inset-0 bg-blood/0 group-hover:bg-blood/5 transition-colors duration-700" />
                </div>
                <div className="p-6 pt-4">
                  <ul className="flex flex-wrap gap-1.5 mb-3">
                    {project.tech.map((t) => (
                      <li key={t}>
                        <span className="rounded-none border-b border-blood/20 px-2 py-0.5 text-[0.7rem] font-bold tracking-wider uppercase text-blood/70">
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="text-xl font-bold tracking-tight mb-2 group-hover:text-blood transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink/60 leading-relaxed mb-4">
                    {project.desc}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blood"
                  >
                    Case study<span aria-hidden="true"> &rarr;</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
