import { useEffect, useState, memo, useRef } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { useQA } from '../context/QAContext'

/*
  QA Magnifying Glass v2
  ─────────────────────
  • La lupa se posiciona SOBRE el elemento con el error real (getBoundingClientRect)
  • Muestra el Bug Report popup
  • Corrige el texto tras 1.2 s
  • Pasa al siguiente bug cuando el usuario sigue scrolleando
*/

const LupaIcon = memo(function LupaIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-xl">
      <circle cx="26" cy="26" r="18" stroke="#10b981" strokeWidth="3" fill="rgba(16,185,129,0.08)" />
      <circle cx="26" cy="26" r="14" stroke="rgba(16,185,129,0.2)" strokeWidth="1" fill="none" />
      <line x1="39" y1="39" x2="57" y2="57" stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 16 Q22 12, 20 20" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
})

const BugTooltip = memo(function BugTooltip({ bug }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="absolute left-1/2 -translate-x-1/2 bg-white border-2 border-text-primary shadow-[4px_4px_0px_rgba(31,41,55,1)] rounded-none px-3 py-2 min-w-[210px] pointer-events-none"
      style={{ bottom: '110%', marginBottom: '8px' }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-1.5">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 font-bold">
          Bug Report
        </span>
      </div>
      <p className="text-xs text-text-secondary leading-snug mb-2">{bug.desc}</p>
      {/* Diff */}
      <div className="flex items-center gap-1.5 pt-1.5 border-t border-border">
        <span className="font-mono text-[11px] text-red-500 line-through">{bug.typo}</span>
        <span className="font-mono text-[11px] text-text-muted">→</span>
        <span className="font-mono text-[11px] text-accent font-bold">{bug.correct}</span>
      </div>
    </motion.div>
  )
})

export default function MagnifyingGlass() {
  const { bugs, fixBug } = useQA() ?? {}
  const { scrollYProgress } = useScroll()

  // Lista ordenada de bug IDs (en orden de aparición en el DOM)
  const [orderedIds, setOrderedIds] = useState([])
  const [activeIdx, setActiveIdx] = useState(-1)
  const [lupaPx, setLupaPx] = useState({ x: -200, y: -200 }) // posición absoluta px
  const [isFixing, setIsFixing] = useState(false)
  const fixTimerRef = useRef(null)

  // Una vez que los bugs están registrados, ordenarlos por posición en el DOM
  useEffect(() => {
    const ids = Object.keys(bugs ?? {})
    if (ids.length === 0) return

    const sorted = ids.sort((a, b) => {
      const rA = bugs[a]?.ref?.current?.getBoundingClientRect().top ?? 0
      const rB = bugs[b]?.ref?.current?.getBoundingClientRect().top ?? 0
      return (rA + window.scrollY) - (rB + window.scrollY)
    })
    setOrderedIds(sorted)
  }, [Object.keys(bugs ?? {}).length]) // re-sort when new bugs register

  // Detectar qué bug está en viewport según scroll
  useEffect(() => {
    const unsub = scrollYProgress.on('change', () => {
      if (!bugs || orderedIds.length === 0) return

      // Buscar el primer bug no corregido cuyo elemento esté visible
      const viewportMid = window.innerHeight * 0.5

      for (let i = 0; i < orderedIds.length; i++) {
        const id = orderedIds[i]
        const bug = bugs[id]
        if (!bug || bug.fixed) continue

        const el = bug.ref?.current
        if (!el) continue

        const rect = el.getBoundingClientRect()
        // Si el elemento está en la mitad superior del viewport
        if (rect.top > 0 && rect.top < viewportMid) {
          if (activeIdx !== i) {
            setActiveIdx(i)
          }
          return
        }
      }
      setActiveIdx(-1)
    })
    return unsub
  }, [scrollYProgress, bugs, orderedIds, activeIdx])

  // Cuando cambia el bug activo: mover la lupa y disparar la corrección
  useEffect(() => {
    if (activeIdx === -1 || !orderedIds[activeIdx]) return
    const id = orderedIds[activeIdx]
    const bug = bugs?.[id]
    if (!bug || bug.fixed) return

    const el = bug.ref?.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    // Centro del elemento + offset scroll
    setLupaPx({
      x: rect.left + rect.width / 2 - 36, // centrar la lupa (72px / 2 = 36)
      y: rect.top + window.scrollY - 60,    // arriba del elemento
    })
    setIsFixing(true)

    // Corregir después de 1.3s
    clearTimeout(fixTimerRef.current)
    
    // Bloquear el scroll
    document.body.style.overflow = 'hidden'

    fixTimerRef.current = setTimeout(() => {
      fixBug?.(id)
      setIsFixing(false)
      document.body.style.overflow = '' // Desbloquear scroll
    }, 1300)

    return () => {
      clearTimeout(fixTimerRef.current)
      document.body.style.overflow = ''
    }
  }, [activeIdx]) // eslint-disable-line

  const activeBugId = orderedIds[activeIdx]
  const activeBug = activeBugId ? bugs?.[activeBugId] : null
  const allFixed = orderedIds.length > 0 && orderedIds.every(id => bugs?.[id]?.fixed)

  if (orderedIds.length === 0) return null

  return (
    <motion.div
      className="absolute z-30 pointer-events-none"
      animate={{
        x: lupaPx.x,
        y: lupaPx.y,
        scale: isFixing ? 1.15 : 1,
        opacity: allFixed ? 0 : activeIdx >= 0 ? 1 : 0.15,
      }}
      transition={{ type: 'spring', stiffness: 120, damping: 22 }}
    >
      <div className="relative">
        <AnimatePresence>
          {isFixing && activeBug && !activeBug.fixed && (
            <BugTooltip bug={activeBug} key={activeBugId} />
          )}
        </AnimatePresence>

        <LupaIcon />

        {/* Anillo pulsante mientras inspecciona */}
        <AnimatePresence>
          {isFixing && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.1, 0.5] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="absolute rounded-full border-2 border-red-400"
              style={{ inset: '-4px 12px 12px -4px' }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
