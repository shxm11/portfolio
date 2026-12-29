import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'

export default function App() {
  return (
    <>
      <Nav />
      <main className="w-full flex flex-col bg-white overflow-hidden">
        <Hero />
        <About />
        <Skills />
      </main>
    </>
  )
}
