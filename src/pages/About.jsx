import { motion } from 'framer-motion'
import { MapPin, Briefcase, Star, Zap } from 'lucide-react'
import { EXPERIENCE, ABOUT_FACTS } from '../data'
import { PageTransition, SectionTag, RevealWrapper, Chip, GlassCard } from '../components/ui'

function TimelineItem({ item, index }) {
  return (
    <RevealWrapper delay={index * 0.1}>
      <div style={{ position: 'relative', paddingLeft: 36, marginBottom: 52 }}>
        {/* Dot */}
        <div style={{
          position: 'absolute',
          left: -5,
          top: 6,
          width: 11,
          height: 11,
          borderRadius: '50%',
          background: item.type === 'current' ? 'var(--accent2)' : 'var(--border2)',
          border: '2px solid var(--bg)',
          boxShadow: item.type === 'current' ? '0 0 0 3px rgba(99,102,241,0.3)' : 'none',
        }} />

        {/* Period */}
        <p style={{
          fontSize: 11,
          color: 'var(--text3)',
          fontFamily: 'JetBrains Mono, monospace',
          marginBottom: 6,
          letterSpacing: 0.5,
        }}>
          {item.period}
          {item.type === 'current' && (
            <span style={{
              marginLeft: 8,
              background: 'rgba(99,102,241,0.15)',
              border: '1px solid rgba(99,102,241,0.3)',
              color: 'var(--accent2)',
              padding: '1px 7px',
              borderRadius: 99,
              fontSize: 10,
              fontWeight: 600,
            }}>
              CURRENT
            </span>
          )}
        </p>

        {/* Role */}
        <h3 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 2,
          color: 'var(--text)',
        }}>
          {item.role}
        </h3>
        <p style={{ fontSize: 15, color: 'var(--accent2)', fontWeight: 500, marginBottom: 4 }}>
          {item.company}
        </p>
        <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 14, fontFamily: 'JetBrains Mono, monospace' }}>
          {item.project}
        </p>

        {/* Description */}
        <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 16 }}>
          {item.description}
        </p>

        {/* Bullets */}
        <ul style={{ marginBottom: 18, paddingLeft: 0, listStyle: 'none' }}>
          {item.bullets.map((b, i) => (
            <li key={i} style={{
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
              fontSize: 14,
              color: 'var(--text2)',
              marginBottom: 8,
              lineHeight: 1.6,
            }}>
              <span style={{
                color: 'var(--accent2)',
                marginTop: 2,
                flexShrink: 0,
                fontFamily: 'JetBrains Mono, monospace',
              }}>›</span>
              {b}
            </li>
          ))}
        </ul>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {item.chips.map(c => <Chip key={c}>{c}</Chip>)}
        </div>
      </div>
    </RevealWrapper>
  )
}

export default function About() {
  return (
    <PageTransition>
      <div style={{ paddingTop: 80 }}>
        {/* ── ABOUT ───────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 0 60px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>About Me</SectionTag>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(28px, 5vw, 48px)',
                fontWeight: 800,
                letterSpacing: -1.5,
                marginBottom: 16,
                color: 'var(--text)',
              }}>
                Engineer. Builder. Problem Solver.
              </h1>
              <p style={{ fontSize: 17, color: 'var(--text2)', maxWidth: 560, fontWeight: 300, marginBottom: 60 }}>
                Turning complex requirements into reliable, high-performance systems.
              </p>
            </RevealWrapper>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 60,
              alignItems: 'start',
            }}>
              {/* Left: narrative */}
              <div>
                {[
                  `I'm a Full Stack Software Engineer at <strong>Tata Consultancy Services</strong>, working on <strong>TCS iON</strong> — a large-scale digital learning platform that serves over a million users. Day to day, that means designing fault-tolerant systems, optimising database queries, shipping real-time features, and making sure a million students can take their exams without interruption.`,
                  `My engineering philosophy is simple: understand the problem deeply before writing a line of code. I care about correctness, performance, and maintainability — not just "it works." I've built WebSocket infrastructure at scale, wired CI/CD pipelines for zero-downtime deploys, and profiled Rails apps down to single slow queries.`,
                  `Before TCS, I worked at Code Inbound LLP building Node.js microservices and Vue.js dashboards for client products. Strong DSA fundamentals (3★ CodeChef) feed directly into how I approach system design and algorithmic challenges at work.`,
                ].map((para, i) => (
                  <RevealWrapper key={i} delay={i * 0.1}>
                    <p
                      style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.85, marginBottom: 20 }}
                      dangerouslySetInnerHTML={{ __html: para.replace(/<strong>/g, '<strong style="color:var(--text);font-weight:500">') }}
                    />
                  </RevealWrapper>
                ))}
              </div>

              {/* Right: fact cards */}
              <div>
                <RevealWrapper>
                  <GlassCard style={{ padding: 28, marginBottom: 16 }}>
                    <p style={{
                      fontFamily: 'Syne, sans-serif',
                      fontWeight: 700,
                      fontSize: 14,
                      marginBottom: 16,
                      color: 'var(--text)',
                    }}>
                      Quick Facts
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {ABOUT_FACTS.map((f, i) => (
                        <li key={i} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 14,
                          color: 'var(--text2)',
                          padding: '9px 0',
                          borderBottom: i < ABOUT_FACTS.length - 1 ? '1px solid var(--border)' : 'none',
                        }}>
                          <span style={{ color: 'var(--text3)' }}>{f.label}</span>
                          <span style={{ fontWeight: 500, color: 'var(--text)', textAlign: 'right', maxWidth: '60%' }}>{f.value}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </RevealWrapper>

                <RevealWrapper delay={0.1}>
                  <GlassCard style={{ padding: 28 }}>
                    <p style={{
                      fontFamily: 'Syne, sans-serif',
                      fontWeight: 700,
                      fontSize: 14,
                      marginBottom: 16,
                      color: 'var(--text)',
                    }}>
                      What I Bring
                    </p>
                    {[
                      { icon: <Zap size={14} />, text: 'Real-time systems at production scale' },
                      { icon: <Briefcase size={14} />, text: '2+ years shipping in enterprise environment' },
                      { icon: <Star size={14} />, text: 'Full ownership — backend, frontend, devops' },
                      { icon: <MapPin size={14} />, text: 'Strong communication & team collaboration' },
                    ].map((item, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: 14,
                        color: 'var(--text2)',
                        marginBottom: 12,
                      }}>
                        <span style={{ color: 'var(--accent2)', flexShrink: 0 }}>{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </GlassCard>
                </RevealWrapper>
              </div>
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ──────────────────────────────────────────────── */}
        <section style={{ padding: '60px 0 100px', borderTop: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>Work History</SectionTag>
              <h2 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 800,
                letterSpacing: -1,
                marginBottom: 14,
                color: 'var(--text)',
              }}>
                Experience
              </h2>
              <p style={{
                fontSize: 17,
                color: 'var(--text2)',
                maxWidth: 500,
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: 60,
              }}>
                Building production systems that people rely on daily.
              </p>
            </RevealWrapper>

            {/* Timeline */}
            <div style={{ position: 'relative', paddingLeft: 1 }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute',
                left: 0,
                top: 8,
                bottom: 8,
                width: 1,
                background: 'linear-gradient(to bottom, var(--accent), var(--border), transparent)',
              }} />

              {EXPERIENCE.map((item, i) => (
                <TimelineItem key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
