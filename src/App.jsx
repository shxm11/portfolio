import Nav from './components/Nav'
import Hero from './components/Hero'

export default function App() {
  return (
    <>
      <Nav />
      <main className="w-full flex flex-col bg-white overflow-hidden">
        <Hero />
      </main>
    </>
  )
}
