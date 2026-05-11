import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, ExternalLink, Terminal } from 'lucide-react'
import { STATS } from '../data'
import { PageTransition, BtnPrimary, BtnOutline, Chip } from '../components/ui'

const FEATURED_TECH = ['Ruby on Rails', 'React.js', 'Node.js', 'PostgreSQL', 'WebSockets', 'TypeScript']

export default function Home() {
  return (
    <PageTransition>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '120px 0 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background orbs */}
        <div
          className="orb"
          style={{
            width: 600,
            height: 600,
            background: 'var(--accent)',
            top: -200,
            right: -100,
            opacity: 0.12,
          }}
        />
        <div
          className="orb"
          style={{
            width: 400,
            height: 400,
            background: '#06b6d4',
            bottom: -100,
            left: -100,
            opacity: 0.09,
          }}
        />

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--surface)',
              border: '1px solid var(--border2)',
              padding: '6px 14px',
              borderRadius: 99,
              fontSize: 13,
              color: 'var(--text2)',
              marginBottom: 28,
              fontWeight: 500,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--green)',
                display: 'block',
                animation: 'pulse-dot 2s ease-in-out infinite',
              }}
            />
            Open to Senior / Lead Roles
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 'clamp(36px, 6vw, 66px)',
              fontWeight: 800,
              letterSpacing: '-2px',
              lineHeight: 1.05,
              marginBottom: 22,
              fontFamily: 'Syne, sans-serif',
            }}
          >
            Building Scalable
            <br />
            <span style={{ color: 'var(--accent2)' }}>
              Systems for Real-World Impact
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: 18,
              color: 'var(--text2)',
              maxWidth: 560,
              marginBottom: 36,
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Full Stack Engineer at <strong style={{ color: 'var(--text)', fontWeight: 500 }}>TCS</strong>, building production systems
            that serve <strong style={{ color: 'var(--text)', fontWeight: 500 }}>1M+ users</strong>. Specialising in
            real-time architectures, Rails backends, and React frontends.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 60 }}
          >
            <Link to="/work">
              <BtnPrimary>
                View My Work <ArrowRight size={15} />
              </BtnPrimary>
            </Link>
            <Link to="/contact">
              <BtnOutline>
                Get In Touch
              </BtnOutline>
            </Link>
            <a
              href="https://github.com/shoby63"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text2)',
                padding: '12px 18px',
                borderRadius: 9,
                fontSize: 15,
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/shobhit-gupta-46873021b/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text2)',
                padding: '12px 18px',
                borderRadius: 9,
                fontSize: 15,
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              <Linkedin size={16} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}
          >
            {STATS.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 30,
                  fontWeight: 800,
                  color: 'var(--text)',
                  letterSpacing: '-1px',
                  lineHeight: 1,
                }}>
                  {s.num}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── QUICK INTRO ─────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }}>
            {[
              {
                icon: '⚡',
                title: 'Real-time Systems',
                desc: 'WebSocket-powered exam delivery and proctoring for 1M+ concurrent users on TCS iON.',
              },
              {
                icon: '🏗️',
                title: 'Full Stack Depth',
                desc: 'Ruby on Rails + PostgreSQL backend, React/Redux/TypeScript frontend, Node.js microservices.',
              },
              {
                icon: '🚀',
                title: 'CI/CD & DevOps',
                desc: 'Zero-downtime deployments with Jenkins pipelines, Passenger server, Linux administration.',
              },
              {
                icon: '📐',
                title: 'System Design',
                desc: 'Strong DSA foundation (3★ CodeChef) applied to designing scalable, maintainable systems.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: '24px',
                  transition: 'border-color 0.2s',
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 12 }}>{card.icon}</div>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 8,
                  color: 'var(--text)',
                }}>
                  {card.title}
                </div>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH I USE ──────────────────────────────────────────────────── */}
      <section style={{ padding: '60px 0 80px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <Terminal size={14} style={{ color: 'var(--accent2)' }} />
            <span style={{
              fontSize: 12,
              fontFamily: 'JetBrains Mono, monospace',
              color: 'var(--text3)',
              letterSpacing: 1,
            }}>
              DAILY DRIVERS
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {FEATURED_TECH.map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Chip>{t}</Chip>
              </motion.div>
            ))}  
            <h1 height="0px">Shobhit</h1>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ───────────────────────────────────────────────────── */}
      <section style={{ padding: '60px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent2)', letterSpacing: 2, marginBottom: 16 }}>
              WHAT'S NEXT
            </p>
            <h2 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(26px, 4vw, 40px)',
              fontWeight: 800,
              letterSpacing: -1,
              marginBottom: 16,
              color: 'var(--text)',
            }}>
              Let's build something great.
            </h2>
            <p style={{ color: 'var(--text2)', fontSize: 17, marginBottom: 32, fontWeight: 300 }}>
              Open to senior engineering roles, interesting problems, and teams that care about craft.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact"><BtnPrimary>Start a Conversation <ArrowRight size={15} /></BtnPrimary></Link>
              <Link to="/blog"><BtnOutline>Read My Writing</BtnOutline></Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
