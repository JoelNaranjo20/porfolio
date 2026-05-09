import { createContext, useContext, useRef, useState, useEffect, useCallback } from 'react'

/* ══════════════════════════════════════════════
   QA Bug System — Context + BuggyText component
   ══════════════════════════════════════════════ */

const QAContext = createContext(null)

export function useQA() {
  return useContext(QAContext)
}

/* ── Provider: manages all bugs state ── */
export function QAProvider({ children }) {
  // Map: bugId → { ref, typo, correct, desc, fixed }
  const [bugs, setBugs] = useState({})

  const registerBug = useCallback((id, data) => {
    setBugs(prev => ({
      ...prev,
      [id]: { ...data, fixed: false },
    }))
  }, [])

  const fixBug = useCallback((id) => {
    setBugs(prev => ({
      ...prev,
      [id]: { ...prev[id], fixed: true },
    }))
  }, [])

  return (
    <QAContext.Provider value={{ bugs, registerBug, fixBug }}>
      {children}
    </QAContext.Provider>
  )
}

/* ── BuggyText: inline text that starts as a typo and gets corrected ── */
export function BuggyText({ id, typo, correct, desc, className = '' }) {
  const ctx = useQA()
  const ref = useRef(null)

  useEffect(() => {
    if (!ctx) return
    ctx.registerBug(id, { ref, typo, correct, desc })
  }, [id]) // eslint-disable-line

  const isFixed = ctx?.bugs[id]?.fixed ?? false

  return (
    <span
      ref={ref}
      data-bug-id={id}
      className={`relative inline-block transition-all duration-500 ${
        isFixed
          ? 'text-inherit'
          : 'underline decoration-red-400 decoration-wavy underline-offset-4'
      } ${className}`}
    >
      {isFixed ? (
        <span className="relative">
          {/* Breve flash verde al corregirse */}
          <span className="relative z-10">{correct}</span>
        </span>
      ) : (
        typo
      )}
    </span>
  )
}
