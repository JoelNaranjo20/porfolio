import { useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MagnifyingGlass from './components/MagnifyingGlass'
import Technologies from './components/Technologies'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { QAProvider } from './context/QAContext'

export default function App() {
  const containerRef = useRef(null)

  return (
    <QAProvider>
      <div ref={containerRef} className="relative overflow-x-hidden grain">
        <Navbar />

        <main className="relative z-10">
          {/* Lupa posicionada de forma absoluta dentro del main */}
          <MagnifyingGlass />

          <Hero />

          <div className="section-divider" />
          <Technologies />

          <div className="section-divider" />
          <About />

          <div className="section-divider" />
          <Projects />

          <div className="section-divider" />
          <Contact />
        </main>

        <footer className="relative z-10 border-t border-white/[0.06]">
          <div className="container-main py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-text-muted text-xs font-mono tracking-wider">
              Joel Naranjo · {new Date().getFullYear()}
            </p>
            <p className="text-text-muted text-xs">
              Diseñado y desarrollado con React + Framer Motion
            </p>
          </div>
        </footer>
      </div>
    </QAProvider>
  )
}
