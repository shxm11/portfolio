import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function DevGridOverlay() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key.toLowerCase() !== 'g' || e.ctrlKey || e.metaKey || e.altKey) return
      const target = e.target
      if (target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
      setVisible((v) => !v)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (!import.meta.env.DEV) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      {visible && (
        <div className="shell grid-12 h-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`${i >= 4 ? 'hidden md:block' : ''} col-span-1 h-full bg-spider/10 border-x border-spider/20`} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main className="w-full flex flex-col bg-white overflow-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <DevGridOverlay />
    </>
  )
}
