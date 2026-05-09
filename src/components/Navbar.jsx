import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'

const navItems = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Tecnologías', href: '#tech' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('Inicio')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Spy on scroll to update active nav item
      const sections = navItems.map(item => document.querySelector(item.href))
      const scrollPosition = window.scrollY + 150

      sections.forEach((section, index) => {
        if (
          section &&
          section.offsetTop <= scrollPosition &&
          section.offsetTop + section.offsetHeight > scrollPosition
        ) {
          setActive(navItems[index].label)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-main flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group"
          onClick={() => setActive('Inicio')}
        >
          <div className="w-8 h-8 rounded-lg bg-black/[0.03] border border-border flex items-center justify-center font-mono font-bold text-sm text-text-primary group-hover:border-accent/40 group-hover:text-accent transition-all duration-300">
            JN
          </div>
          <span className="font-semibold text-text-primary text-sm tracking-tight group-hover:text-text-secondary transition-colors">
            Joel Naranjo
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1 glass rounded-full px-4 py-1.5">
          {navItems.map(item => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`relative px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  active === item.label
                    ? 'text-accent'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center rounded-full bg-accent px-5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-accent-hover hover:scale-105 active:scale-95"
        >
          Hablemos
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-border mt-3"
          >
            <ul className="flex flex-col py-4 px-6 space-y-4">
              {navItems.map(item => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActive(item.label)
                      setMobileMenuOpen(false)
                    }}
                    className={`block text-sm font-medium ${
                      active === item.label ? 'text-accent' : 'text-text-secondary'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-border">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white"
                >
                  Hablemos
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
