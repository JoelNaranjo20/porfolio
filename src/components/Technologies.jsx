import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code, TestTube, GitBranch, Rocket, Bug, CheckCircle } from '@phosphor-icons/react'

const PROCESS = [
  {
    icon: Code,
    step: '01',
    title: 'Desarrollo',
    color: 'bg-green-100 border-green-300',
    items: ['React / Next.js', 'Node.js + Express', 'PostgreSQL / Supabase', 'TypeScript'],
    desc: 'Construyo interfaces fluidas y APIs sólidas con arquitecturas escalables desde el principio.',
  },
  {
    icon: TestTube,
    step: '02',
    title: 'Testing',
    color: 'bg-blue-100 border-blue-300',
    items: ['Cypress E2E', 'Jest / Vitest', 'Selenium', 'Testing Library'],
    desc: 'Cada feature lleva sus tests. Sin cobertura no hay deploy. Los bugs los encuentro yo, no el cliente.',
  },
  {
    icon: GitBranch,
    step: '03',
    title: 'CI/CD',
    color: 'bg-yellow-100 border-yellow-300',
    items: ['GitHub Actions', 'Docker', 'Vercel / Railway', 'Pipelines automatizados'],
    desc: 'Integración y entrega continua para que el código llegue a producción rápido y sin sorpresas.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Producción',
    color: 'bg-purple-100 border-purple-300',
    items: ['Monitoreo de errores', 'Logs & alertas', 'Hotfixes rápidos', 'Documentación'],
    desc: 'El trabajo no termina en el merge. Monitoreo activo y documentación clara para el equipo.',
  },
]

const PHILOSOPHY = [
  { icon: Bug, text: 'Si tú no testeas tu código, lo testeará el usuario.' },
  { icon: CheckCircle, text: 'Un bug encontrado en desarrollo vale por diez en producción.' },
  { icon: Code, text: 'El mejor código es el que no necesita explicación.' },
]

export default function Technologies() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const xPos = useTransform(scrollYProgress, [0, 1], [30, -20])

  return (
    <section id="tech" className="section-spacing relative overflow-hidden bg-bg-surface border-y-2 border-text-primary" ref={containerRef}>
      <div className="container-main relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-6 border-b-2 border-accent pb-1 bg-white px-3 py-1 border-2 border-accent shadow-[2px_2px_0px_rgba(16,185,129,1)]">
            Workflow & Proceso
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-text-primary mb-6">
            Mi forma de trabajar
          </h2>
          <p className="font-sans text-text-secondary text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            No soy solo desarrollador. No soy solo QA. Soy los dos al mismo tiempo —
            escribo el código <span className="font-semibold text-text-primary">y</span> me encargo de
            que funcione. Cada línea sale probada, documentada y lista para producción.
          </p>
        </motion.div>

        {/* ── Process Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PROCESS.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border-2 border-text-primary shadow-[4px_4px_0px_rgba(31,41,55,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(31,41,55,1)] transition-all duration-300"
              >
                {/* Cabecera de color */}
                <div className={`${p.color} border-b-2 border-text-primary px-4 py-3 flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <Icon size={18} weight="bold" className="text-text-primary" />
                    <span className="font-serif font-bold text-text-primary text-sm">{p.title}</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-text-primary/40">{p.step}</span>
                </div>
                {/* Cuerpo */}
                <div className="p-4">
                  <p className="text-xs text-text-secondary leading-relaxed mb-4 font-light">{p.desc}</p>
                  <ul className="space-y-1.5">
                    {p.items.map(item => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                        <span className="font-mono text-[11px] text-text-primary font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ── Filosofía ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="border-2 border-text-primary bg-white p-6 md:p-8 shadow-[4px_4px_0px_rgba(31,41,55,1)]"
        >
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-0 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-border">
            {PHILOSOPHY.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex-1 flex items-start gap-3 sm:px-6 first:pl-0 last:pr-0 pt-6 sm:pt-0 first:pt-0">
                  <Icon size={20} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />
                  <p className="font-serif italic text-text-primary text-sm sm:text-base leading-snug">
                    "{item.text}"
                  </p>
                </div>
              )
            })}
          </div>
        </motion.div>

      </div>

      {/* ── Animated Hand ── */}
      <motion.div
        style={{ x: xPos }}
        className="absolute right-[-120px] bottom-[-5%] z-0 pointer-events-none mix-blend-multiply opacity-60"
      >
        <img
          src="/mano.png"
          alt="Hand"
          className="w-[500px] sm:w-[700px] lg:w-[900px] max-w-none h-auto drop-shadow-2xl"
        />
      </motion.div>
    </section>
  )
}
