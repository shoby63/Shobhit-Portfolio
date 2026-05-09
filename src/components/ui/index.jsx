import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'

// ── Section Tag ──────────────────────────────────────────────────────────────
export function SectionTag({ children }) {
  return (
    <p style={{
      display: 'inline-block',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: 'var(--accent2)',
      marginBottom: 14,
      fontFamily: 'JetBrains Mono, monospace',
    }}>
      {children}
    </p>
  )
}

// ── Reveal on scroll ─────────────────────────────────────────────────────────
export function RevealWrapper({ children, delay = 0, className = '' }) {
  const [ref, visible] = useScrollReveal()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

// ── Tech Chip ────────────────────────────────────────────────────────────────
export function Chip({ children }) {
  return (
    <span style={{
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      padding: '3px 10px',
      borderRadius: 99,
      fontSize: 11.5,
      color: 'var(--text2)',
      fontWeight: 500,
      fontFamily: 'JetBrains Mono, monospace',
      whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  )
}

// ── Button Primary ───────────────────────────────────────────────────────────
export function BtnPrimary({ children, onClick, href, style = {} }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--accent)',
    color: '#fff',
    padding: '12px 26px',
    borderRadius: 9,
    fontWeight: 600,
    fontSize: 15,
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif',
    transition: 'all 0.2s',
    ...style,
  }

  if (href) return <a href={href} style={base}>{children}</a>
  return <button onClick={onClick} style={base}>{children}</button>
}

// ── Button Outline ───────────────────────────────────────────────────────────
export function BtnOutline({ children, onClick, href, style = {} }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'transparent',
    color: 'var(--text)',
    padding: '12px 26px',
    borderRadius: 9,
    fontWeight: 600,
    fontSize: 15,
    textDecoration: 'none',
    border: '1px solid var(--border2)',
    cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif',
    transition: 'all 0.2s',
    ...style,
  }

  if (href) return <a href={href} style={base}>{children}</a>
  return <button onClick={onClick} style={base}>{children}</button>
}

// ── Glass Card ───────────────────────────────────────────────────────────────
export function GlassCard({ children, style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ── Page transition wrapper ──────────────────────────────────────────────────
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
