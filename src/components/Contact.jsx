import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import webImg from '../assets/web1.webp'
import hangSpidey from '../assets/spydy_hang.webp'
import spiderImg from '../assets/spydy.webp'
gsap.registerPlugin(ScrollTrigger)

const WEB3FORMS_ACCESS_KEY = '3d8dbcf3-412b-4213-bf3a-8be0c30593e7'

const CONTACT_INFO = [
  { label: 'Email', value: 'shamnaicker10@gmail.com', href: 'mailto:shamnaicker10@gmail.com' },
  { label: 'Phone', value: '+91 95793 25583', href: 'tel:+919579325583' },
  { label: 'LinkedIn', value: 'Shamkumar Naicker', href: 'https://www.linkedin.com/in/shamkumar-naicker-95304521a/', external: true },
  { label: 'GitHub', value: '@shxm11', href: 'https://github.com/shxm11/', external: true },
]

const INFO_ICONS = {
  Email: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
    </svg>
  ),
  Phone: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.5a1 1 0 01.96.72l1.2 4a1 1 0 01-.4 1.1l-1.4 1a12 12 0 005.6 5.6l1-1.4a1 1 0 011.1-.4l4 1.2a1 1 0 01.72.96V19a2 2 0 01-2 2H8a3 3 0 01-3-3V5z" />
    </svg>
  ),
  LinkedIn: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4v15h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.6c0-1.81-.03-4.14-2.52-4.14-2.52 0-2.9 1.97-2.9 4.02V23H8V8z" />
    </svg>
  ),
  GitHub: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 015.74 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  ),
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errorMsg, setErrorMsg] = useState('')
  const timerRef = useRef(null)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const bgWebRef = useRef(null)
  const cardRef = useRef(null)
  const hangRef = useRef(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const bot = e.target.botcheck?.checked
    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Portfolio Contact Form',
          replyto: form.email,
          botcheck: bot ? 'true' : '',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success !== false) {
        setStatus('success')
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => {
          setStatus('idle')
          setForm({ name: '', email: '', message: '' })
        }, 4000)
      } else {
        setStatus('error')
        setErrorMsg("Couldn't send your message right now. Please try again or email me directly:")
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg("Couldn't send your message right now. Please try again or email me directly:")
    }
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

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
          cardRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.4)' },
          '-=0.3'
        )

      gsap.to(bgWebRef.current, { scale: 1.15, opacity: 0.06, repeat: -1, yoyo: true, duration: 4.5, ease: 'sine.inOut' })
      gsap.to(hangRef.current, { rotation: 8, transformOrigin: 'top center', repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative w-full bg-white text-gray-900 py-16 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100">
      <div className="absolute bottom-0 left-0 pointer-events-none overflow-hidden z-0">
        <img ref={bgWebRef} src={webImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] object-contain opacity-[0.04] mix-blend-multiply [translate:-25%_25%]" />
      </div>
      <div ref={hangRef} className="absolute top-0 right-8 md:right-20 z-30 pointer-events-none flex flex-col items-center origin-top">
        <div className="w-[2px] h-24 md:h-36 bg-gradient-to-b from-transparent to-gray-400 opacity-60" />
        <img src={hangSpidey} alt="Hanging Spider-Man" loading="lazy" decoding="async" className="w-40 md:w-60 h-auto object-contain drop-shadow-2xl -mt-2" />
      </div>
      <div ref={headingRef} className="flex flex-col items-center text-center mb-10 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src={spiderImg} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-4 h-4 object-contain" />
          Get In Touch
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-gray-900" style={{ textShadow: '2px 2px 0px #fca5a5' }}>CONTACT.</h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl mb-6 z-10">
        {CONTACT_INFO.map((item) => (
          <a
            key={item.label}
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center gap-3 bg-gray-50/90 border border-gray-200 rounded-xl p-4 min-w-0 transition-all duration-300 hover:border-[#a31515] hover:shadow-[0_8px_20px_rgba(163,21,21,0.15)] hover:[translate:0_-2px] focus-visible:ring-2 focus-visible:ring-[#a31515] focus-visible:outline-none"
          >
            <span className="w-9 h-9 shrink-0 rounded-lg bg-[#a31515]/10 text-[#a31515] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#a31515] group-hover:text-white">{INFO_ICONS[item.label]}</span>
            <span className="flex flex-col min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{item.label}</span>
              <span className="text-sm font-semibold text-gray-900 break-words leading-snug">{item.value}</span>
            </span>
          </a>
        ))}
      </div>

      <div ref={cardRef} className="w-full max-w-2xl bg-gray-50/90 backdrop-blur-sm border border-gray-200 p-8 rounded-2xl shadow-sm relative z-10">
        {status === 'success' ? (
          <div aria-live="polite" className="py-12 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#a31515] text-white rounded-full flex items-center justify-center text-xl font-black mb-4 shadow-md animate-bounce">✓</div>
            <h3 className="text-xl font-black uppercase tracking-tight text-gray-900 mb-2">Message Sent!</h3>
            <p className="text-sm text-gray-600 font-medium">Thanks for reaching out. I'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-gray-600">Your Name</label>
                <input id="contact-name" name="name" required type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your name" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#a31515] focus:ring-1 focus:ring-[#a31515] transition-all" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-gray-600">Your Email</label>
                <input id="contact-email" name="email" required type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@example.com" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#a31515] focus:ring-1 focus:ring-[#a31515] transition-all" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-gray-600">Message</label>
              <textarea id="contact-message" name="message" required rows="4" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Tell me about your project or opportunity..." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#a31515] focus:ring-1 focus:ring-[#a31515] transition-all resize-none" />
            </div>
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            <button type="submit" disabled={status === 'sending'} className="w-full bg-[#a31515] hover:bg-[#7a0f0f] text-white py-3.5 rounded-xl font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-[0_4px_15px_rgba(163,21,21,0.3)] hover:shadow-[0_6px_20px_rgba(163,21,21,0.5)] cursor-pointer mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'error' && (
              <div aria-live="polite" className="text-xs font-semibold text-[#a31515]">
                {errorMsg}{' '}
                <a href="mailto:shamnaicker10@gmail.com" className="underline">shamnaicker10@gmail.com</a>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
