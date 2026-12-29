import { useRef } from 'react'
import gsap from 'gsap'
import { useGsap, EASE, revealText, revealStagger } from '../hooks/useMotion'

export default function Contact() {
  const eyebrowRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const linkRef = useRef(null)

  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    revealText(eyebrowRef.current, { duration: 1, delay: 0.1, scrollTrigger: { trigger: headingRef.current, start: 'top 80%', toggleActions: 'play none none none' } })
    revealText(headingRef.current, { duration: 1.2, delay: 0.25, scrollTrigger: { trigger: headingRef.current, start: 'top 80%', toggleActions: 'play none none none' } })
    revealStagger(
      [descRef.current, linkRef.current],
      { duration: 0.8, stagger: 0.2, delay: 0.45, from: { opacity: 0, y: 18 }, scrollTrigger: { trigger: headingRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
    )
  })

  return (
    <section id="contact" className="section bg-ink text-paper" aria-labelledby="contact-heading">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div ref={eyebrowRef} className="eyebrow mx-auto mb-4">GET IN TOUCH</div>
          <h2 ref={headingRef} id="contact-heading" className="h2 mb-8">
            Available for<br />selected projects
          </h2>
          <p ref={descRef} className="text-paper/70 leading-relaxed mb-10">
            I&rsquo;m currently open to freelance work and full-time
            opportunities. If you have an interesting project, I&rsquo;d love to
            hear about it.
          </p>
          <a
            ref={linkRef}
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center gap-2 rounded-none border-b-2 border-b-paper/40 pb-1 font-bold tracking-wider uppercase hover:border-blood transition-colors"
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2, ease: EASE.sine })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2, ease: EASE.sine })}
          >
            hello@example.com<span aria-hidden="true"> &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
