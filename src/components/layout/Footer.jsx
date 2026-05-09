import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '40px 0',
        background: 'var(--bg)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <Link
              to="/"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                fontSize: 16,
                color: 'var(--text)',
                textDecoration: 'none',
              }}
            >
              SG<span style={{ color: 'var(--accent2)' }}>.</span>
            </Link>
            <p style={{ fontSize: 13, color: 'var(--text3)', marginTop: 6 }}>
              © {year} Shobhit Gupta. Building for scale.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { href: 'https://github.com/shobhitgupta', icon: <Github size={16} />, label: 'GitHub' },
              { href: 'https://linkedin.com/in/shobhitgupta', icon: <Linkedin size={16} />, label: 'LinkedIn' },
              { href: 'mailto:shobhit@example.com', icon: <Mail size={16} />, label: 'Email' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text2)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
