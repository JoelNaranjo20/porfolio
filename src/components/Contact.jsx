import { motion } from 'framer-motion'
import { Envelope, LinkedinLogo, GithubLogo, PaperPlaneTilt, ArrowUpRight } from '@phosphor-icons/react'

const links = [
  { label: 'Email', href: 'mailto:joel@example.com', icon: Envelope, handle: 'joel@example.com', bg: 'bg-green-100' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/joelnaranjo', icon: LinkedinLogo, handle: '/in/joelnaranjo', bg: 'bg-blue-100' },
  { label: 'GitHub', href: 'https://github.com/joelnaranjo', icon: GithubLogo, handle: '@joelnaranjo', bg: 'bg-gray-200' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-spacing bg-bg-primary">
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
            Contacto
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-text-primary mb-6">
            Trabajemos{' '}
            <span className="text-accent italic">juntos</span>
          </h2>
          <p className="font-sans text-text-secondary text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-light">
            Estoy abierto a nuevas oportunidades, proyectos freelance y
            colaboraciones. Si tienes una idea, hablemos.
          </p>
        </motion.div>

        {/* ── Content card ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white border-2 border-text-primary p-8 md:p-12 container-narrow shadow-[8px_8px_0px_rgba(31,41,55,1)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left — CTA */}
            <div>
              <h3 className="font-serif text-3xl font-bold text-text-primary mb-4 tracking-tight leading-tight">
                Comencemos un proyecto
              </h3>
              <p className="text-base text-text-secondary leading-relaxed mb-8 font-light">
                Si necesitas a alguien que asegure la calidad de tu producto
                desde la primera línea de código, estoy disponible.
              </p>
              <a
                href="mailto:joel@example.com"
                className="group inline-flex items-center gap-3 bg-accent px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent-hover shadow-[4px_4px_0px_rgba(31,41,55,1)] hover:shadow-[6px_6px_0px_rgba(31,41,55,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(31,41,55,1)] border-2 border-text-primary"
              >
                <PaperPlaneTilt size={18} weight="bold" className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                Enviar mensaje
              </a>
            </div>

            {/* Right — Links */}
            <div className="space-y-4">
              {links.map((link, i) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    whileHover={{ x: -4, y: -4, transition: { duration: 0.2 } }}
                    className="group flex items-center gap-4 bg-bg-surface border-2 border-text-primary p-3 transition-all duration-300 hover:shadow-[4px_4px_0px_rgba(31,41,55,1)]"
                  >
                    <div className={`w-12 h-12 flex items-center justify-center text-text-primary border-2 border-text-primary flex-shrink-0 ${link.bg}`}>
                      <Icon size={24} weight="bold" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-text-primary tracking-tight">{link.label}</p>
                      <p className="text-[11px] text-text-secondary font-mono truncate">{link.handle}</p>
                    </div>
                    <ArrowUpRight size={16} weight="bold" className="text-text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all mr-2" />
                  </motion.a>
                )
              })}

              {/* Terminal */}
              <div className="bg-[#1e1e1e] border-2 border-text-primary p-4 mt-6 shadow-[4px_4px_0px_rgba(31,41,55,1)]">
                <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
                  <span className="w-3 h-3 rounded-full bg-error" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-success" />
                  <span className="ml-2 font-mono text-[10px] text-white/50 uppercase tracking-widest font-bold">terminal</span>
                </div>
                <p className="font-mono text-xs text-white/80 leading-loose"><span className="text-accent font-bold">$</span> echo &quot;Gracias por visitar&quot;</p>
                <p className="font-mono text-xs text-success mt-1 leading-loose">Gracias por visitar</p>
                <p className="font-mono text-xs text-white/50 mt-1"><span className="text-accent font-bold">$</span> <span className="animate-pulse">_</span></p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
