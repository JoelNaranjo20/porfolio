import { memo } from 'react'
import { motion } from 'framer-motion'
import { BuggyText } from '../context/QAContext'
import {
  Lightning,
  UsersThree,
  MagnifyingGlass,
  TrendUp,
  Brain,
  Handshake,
} from '@phosphor-icons/react'

const skills = [
  { icon: Lightning, title: 'Resolución', desc: 'Descompongo problemas complejos en pasos claros.', bg: 'bg-green-100', text: 'text-green-700' },
  { icon: UsersThree, title: 'Equipo', desc: 'Comunicación clara con diseñadores y PMs.', bg: 'bg-blue-100', text: 'text-blue-700' },
  { icon: MagnifyingGlass, title: 'Detalle', desc: 'Mi enfoque QA me hace ver lo que otros no ven.', bg: 'bg-accent/20', text: 'text-accent-hover' },
  { icon: TrendUp, title: 'Aprendizaje', desc: 'Actualizado con las últimas herramientas.', bg: 'bg-yellow-100', text: 'text-yellow-700' },
  { icon: Brain, title: 'Crítica', desc: 'Cuestiono cómo puede fallar el código.', bg: 'bg-purple-100', text: 'text-purple-700' },
  { icon: Handshake, title: 'Mentoría', desc: 'Elevo el nivel técnico del equipo.', bg: 'bg-rose-100', text: 'text-rose-700' },
]

const Card = memo(function Card({ skill, index }) {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border-2 border-text-primary p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[4px_4px_0px_rgba(31,41,55,1)]"
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-none border-2 border-text-primary ${skill.bg} mb-5 shadow-[2px_2px_0px_rgba(31,41,55,1)]`}>
        <Icon size={24} weight="bold" className={skill.text} />
      </div>
      <h3 className="font-serif text-xl font-bold text-text-primary mb-2 tracking-tight">{skill.title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed font-light">{skill.desc}</p>
    </motion.div>
  )
})

export default function About() {
  return (
    <section id="about" className="section-spacing bg-bg-surface">
      <div className="container-main">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-24"
        >
          <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-6 border-b-2 border-accent pb-1">
            Sobre mi
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-text-primary mb-6">
            Código que funciona.<br/>
            <span className="text-accent italic">Tests que lo prueban.</span>
          </h2>
          <p className="font-sans text-text-secondary text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Soy un{' '}
            <BuggyText id="bug-about-1" typo="desarollador" correct="desarrollador" desc='Falta una "r" en desarrollador' />
            {' '}full-stack con{' '}
            <BuggyText id="bug-about-2" typo="enfoqe" correct="enfoque" desc='Letra faltante en "enfoque"' />
            {' '}en calidad de software. Combino desarrollo y QA para entregar productos robustos.
          </p>
        </motion.div>

        {/* ── Content: 2 columns ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-center">
          {/* Left — About text */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 lg:pr-12"
          >
            <p className="text-text-primary text-xl font-serif leading-relaxed">
              Trabajo con stacks modernos como <span className="font-bold">React, Next.js, Node.js y Supabase.</span>
            </p>
            <p className="text-text-secondary text-base leading-relaxed font-light">
              En el lado de testing, domino Cypress, Jest y Selenium para automatizar lo que otros revisan manualmente.
            </p>
            <div className="pl-6 border-l-4 border-accent">
              <p className="text-text-primary text-lg font-serif italic">
                "El mejor código es el que se puede testear, y el mejor test es el que encuentra bugs antes que el usuario."
              </p>
            </div>
          </motion.div>

          {/* Right — QA Inspector demo */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#1e1e1e] border-2 border-text-primary p-8 shadow-[8px_8px_0px_rgba(31,41,55,1)]"
          >
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-error animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
                QA Inspector
              </span>
            </div>
            <p className="font-mono text-sm text-white/70 leading-loose">
              El <span className="qa-error-underline text-error">desarollo</span>{' '}
              de <span className="qa-error-underline text-error">aplicasiones</span>{' '}
              requiere <span className="qa-error-underline text-error">caliadad</span>.
            </p>
            <p className="font-mono text-sm text-success mt-4 leading-loose bg-success/10 p-2 border-l-2 border-success">
              El <span className="font-bold">desarrollo</span>{' '}
              de <span className="font-bold">aplicaciones</span>{' '}
              requiere <span className="font-bold">calidad</span>.{' '}
              <span className="text-white/40 block mt-2">// fixed</span>
            </p>
          </motion.div>
        </div>

        {/* ── Skills grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <Card key={skill.title} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
