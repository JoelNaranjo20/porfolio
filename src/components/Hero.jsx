import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Chats } from '@phosphor-icons/react'

const PHRASES = ['Hola, soy Joel.', "Hello, I'm Joel."]

function useTypewriter(phrases, { typeSpeed = 150, deleteSpeed = 60, pauseMs = 1800, maxLoops = 2 } = {}) {
  const [display, setDisplay] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopCount, setLoopCount] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    if (isDone) return;

    const current = phrases[phraseIdx]
    let timeout

    if (!isDeleting && display === current) {
      // Frase completa → comprobar si hemos terminado todos los ciclos
      if (phraseIdx === phrases.length - 1 && loopCount === maxLoops - 1) {
        setIsDone(true);
        return;
      }
      
      // Si no, esperar y luego borrar
      timeout = setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && display === '') {
      // Borrado completo → pasar a la siguiente frase o incrementar ciclo
      setIsDeleting(false)
      if (phraseIdx === phrases.length - 1) {
        setLoopCount(c => c + 1)
        setPhraseIdx(0)
      } else {
        setPhraseIdx(i => i + 1)
      }
    } else {
      // Escribir o borrar letra por letra
      timeout = setTimeout(() => {
        setDisplay(isDeleting
          ? current.slice(0, display.length - 1)
          : current.slice(0, display.length + 1)
        )
      }, isDeleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [display, isDeleting, phraseIdx, phrases, typeSpeed, deleteSpeed, pauseMs, loopCount, maxLoops, isDone])

  return display
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const typed = useTypewriter(PHRASES)
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-24 overflow-hidden bg-bg-primary">
      {/* Decoración de fondo sutil */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container-main section-spacing relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* ── Photo block with QA and CODER ── */}
          <motion.div
            variants={fadeUp}
            className="relative w-screen -mx-[var(--container-padding,1.5rem)] mb-16 md:mb-20 mt-8 flex items-center justify-center gap-6 sm:gap-10 md:gap-16 px-4 sm:px-10"
          >
            {/* Texto Izquierdo */}
            <div className="flex-1 flex justify-end">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary/10 select-none tracking-tighter text-right leading-[0.88] uppercase">
                QUALITY<br />ASSURANCE
              </span>
            </div>

            {/* Foto Central — anclada en el centro real del viewport */}
            <div className="flex-shrink-0 relative z-20 group">
              <div className="relative w-44 h-60 sm:w-52 sm:h-72 md:w-60 md:h-80 shadow-2xl shadow-text-primary/20 transition-transform duration-500 group-hover:scale-[1.03] -rotate-2 group-hover:rotate-0">
                <div className="absolute inset-0 bg-white p-2 sm:p-3 shadow-xl border-2 border-border-light">
                  <div className="w-full h-full overflow-hidden border border-border/10 relative">
                    <img
                      src="/joel naranjo.png"
                      alt="Joel Naranjo"
                      className="w-full h-full object-cover object-top filter contrast-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.2) 1px, transparent 1px)', backgroundSize: '4px 4px' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Texto Derecho */}
            <div className="flex-1 flex justify-start">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary/10 select-none tracking-tighter text-left leading-[0.88] uppercase">
                SOFTWARE<br />DEVELOPER
              </span>
            </div>
          </motion.div>

          {/* ── Title & Subtitle ── */}
          <motion.div variants={fadeUp} className="mb-10 max-w-3xl mx-auto">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-text-primary mb-6 leading-tight tracking-tight min-h-[1.2em]">
              {typed}
              {/* Cursor parpadeante */}
              <span
                className="inline-block w-[3px] h-[0.85em] ml-1 bg-accent align-middle"
                style={{ animation: 'blink 0.9s step-end infinite' }}
              />
            </h1>
            <p className="font-sans text-xl sm:text-2xl text-text-secondary leading-relaxed font-light">
              Desarrollador de Software y <span className="font-semibold text-text-primary">QA Engineer</span>. 
              Construyo interfaces fluidas y las pruebo hasta romperlas. 
              <span className="block mt-2 font-serif italic text-accent text-lg">Sin errores, sin excusas.</span>
            </p>
          </motion.div>

          {/* ── CTAs ── */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4 mb-16">
            <a href="#projects" className="group inline-flex items-center gap-3 bg-accent px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:-translate-y-1 shadow-[4px_4px_0px_rgba(31,41,55,1)] hover:shadow-[6px_6px_0px_rgba(31,41,55,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(31,41,55,1)] border-2 border-text-primary">
              Ver proyectos
              <ArrowDown size={16} weight="bold" className="transition-transform group-hover:translate-y-1" />
            </a>
            <a href="#contact" className="group inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-semibold text-text-primary transition-all duration-300 hover:-translate-y-1 shadow-[4px_4px_0px_rgba(31,41,55,0.1)] hover:shadow-[6px_6px_0px_rgba(31,41,55,0.1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(31,41,55,0.1)] border-2 border-border">
              <Chats size={18} weight="fill" className="text-accent" />
              Hablemos
            </a>
          </motion.div>

          {/* ── Stats ── */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-x-16 gap-y-8 pt-12 border-t border-border w-full max-w-3xl">
            {[
              { v: '3+', l: 'Años experiencia' },
              { v: '15+', l: 'Proyectos' },
              { v: '99%', l: 'Cobertura QA' },
            ].map(s => (
              <div key={s.l} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-text-primary font-serif mb-2 tracking-tight">{s.v}</p>
                <p className="text-xs text-text-secondary font-medium uppercase tracking-[0.2em]">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-text-secondary font-semibold font-mono uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }} 
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent" 
          />
        </div>
      </motion.div>
    </section>
  )
}
