import { memo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import { BuggyText } from '../context/QAContext'

const projects = [
  {
    title: 'Control Sanitario',
    description: 'Plataforma SaaS multi-tenant para monitoreo sanitario municipal. Dashboard con gestión de establecimientos y expedientes clínicos.',
    tags: ['Next.js', 'React 19', 'Supabase', 'Tailwind'],
    color: 'bg-green-100',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Magnasoft POS',
    description: 'Sistema POS en producción para lavaderos automotrices. Gestión de clientes, vehículos, créditos y reportes financieros.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Desktop'],
    color: 'bg-blue-100',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'QA Automation Suite',
    description: 'Framework de testing automatizado con cobertura E2E, integración y unitaria. Pipelines CI/CD con reportes de cobertura.',
    tags: ['Cypress', 'Jest', 'Selenium', 'CI/CD'],
    color: 'bg-yellow-100',
    liveUrl: null,
    githubUrl: '#',
  },
  {
    title: 'Portfolio Personal',
    description: 'Este sitio. Diseño editorial neo-brutalista. Animaciones scroll-based con inspector QA.',
    tags: ['React', 'Framer Motion', 'Tailwind v4'],
    color: 'bg-purple-100',
    liveUrl: '#',
    githubUrl: '#',
  },
]

const ProjectCard = memo(function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <article
        className="group bg-white border-2 border-text-primary h-full flex flex-col transition-all duration-300 hover:-translate-y-2 shadow-[4px_4px_0px_rgba(31,41,55,1)] hover:shadow-[8px_8px_0px_rgba(31,41,55,1)]"
      >
        {/* Header Block */}
        <div className={`h-32 border-b-2 border-text-primary ${project.color} relative p-4 flex flex-col justify-between overflow-hidden`}>
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(31,41,55,1) 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }} />
          <span className="relative z-10 font-mono text-[11px] font-bold text-text-primary bg-white/50 px-2 py-1 border border-text-primary/20 self-end">
            0{index + 1}
          </span>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1 bg-white">
          <div className="flex items-start justify-between mb-3 gap-4">
            <h3 className="font-serif text-2xl font-bold text-text-primary tracking-tight leading-tight group-hover:text-accent transition-colors">{project.title}</h3>
            <div className="flex gap-2 flex-shrink-0">
              {project.githubUrl && (
                <a href={project.githubUrl} className="w-8 h-8 flex items-center justify-center border-2 border-text-primary bg-bg-surface hover:bg-accent hover:text-white hover:-translate-y-0.5 transition-all shadow-[2px_2px_0px_rgba(31,41,55,1)] hover:shadow-[3px_3px_0px_rgba(31,41,55,1)]" aria-label="GitHub">
                  <GithubLogo size={16} weight="bold" />
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} className="w-8 h-8 flex items-center justify-center border-2 border-text-primary bg-bg-surface hover:bg-accent hover:text-white hover:-translate-y-0.5 transition-all shadow-[2px_2px_0px_rgba(31,41,55,1)] hover:shadow-[3px_3px_0px_rgba(31,41,55,1)]" aria-label="Live">
                  <ArrowUpRight size={16} weight="bold" />
                </a>
              )}
            </div>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed mb-6 flex-1 font-light">{project.description}</p>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-border border-dashed">
            {project.tags.map(t => (
              <span key={t} className="px-2.5 py-1 border border-text-primary bg-bg-surface text-[10px] font-mono font-bold text-text-primary uppercase tracking-wider">{t}</span>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  )
})

export default function Projects() {
  return (
    <section id="projects" className="section-spacing bg-bg-primary">
      <div className="container-main">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-6 border-b-2 border-accent pb-1">
            Proyectos
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-text-primary mb-6">
            Lo que he construido
          </h2>
          <p className="font-sans text-text-secondary text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-light">
            Proyectos reales en <BuggyText id="bug-proj-1" typo="produccion" correct="producción" desc='Falta tilde en "producción"' />. Cada uno testeado, <BuggyText id="bug-proj-2" typo="documntado" correct="documentado" desc='Falta una "e" en "documentado"' /> y mantenido.
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
