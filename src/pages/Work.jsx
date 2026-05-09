import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { PROJECTS, SKILLS, SKILL_BADGES } from '../data'
import { PageTransition, SectionTag, RevealWrapper, Chip, GlassCard } from '../components/ui'

// ── Animated skill bar ────────────────────────────────────────────────────────
function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay * 1000)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [level, delay])

  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 7,
        fontSize: 13,
        color: 'var(--text2)',
        fontWeight: 500,
      }}>
        <span>{name}</span>
        <span style={{ color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>
          {level}%
        </span>
      </div>
      <div style={{
        background: 'var(--surface2)',
        borderRadius: 99,
        height: 4,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${width}%`,
          background: 'linear-gradient(90deg, var(--accent3), var(--accent2))',
          borderRadius: 99,
          transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }} />
      </div>
    </div>
  )
}

// ── Project card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <RevealWrapper delay={index * 0.1}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: 'var(--surface)',
          border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
          borderRadius: 16,
          padding: 28,
          transition: 'all 0.25s',
          transform: hovered ? 'translateY(-4px)' : 'none',
          boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.25)' : 'none',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            {project.featured && (
              <span style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                color: 'var(--accent2)',
                fontFamily: 'JetBrains Mono, monospace',
                marginBottom: 6,
                display: 'block',
              }}>
                Featured
              </span>
            )}
            <h3 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 20,
              fontWeight: 700,
              color: 'var(--text)',
              marginBottom: 2,
            }}>
              {project.name}
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace' }}>
              {project.tagline}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {project.github && project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--text3)', transition: 'color 0.2s' }}>
                <Github size={16} />
              </a>
            )}
            {project.live && project.live !== '#' && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--text3)', transition: 'color 0.2s' }}>
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Accent line */}
        <div style={{
          height: 2,
          background: `linear-gradient(90deg, ${project.accent}, transparent)`,
          borderRadius: 99,
          marginBottom: 16,
        }} />

        {/* Description */}
        <p style={{ fontSize: 14.5, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16, flex: 1 }}>
          {project.description}
        </p>

        {/* Impact */}
        <div style={{
          background: 'var(--surface2)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '8px 12px',
          marginBottom: 16,
          fontSize: 12.5,
          color: 'var(--text3)',
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          ↗ {project.impact}
        </div>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {project.chips.map(c => <Chip key={c}>{c}</Chip>)}
        </div>
      </div>
    </RevealWrapper>
  )
}

export default function Work() {
  return (
    <PageTransition>
      <div style={{ paddingTop: 80 }}>

        {/* ── PROJECTS ────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 0 60px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>Things I've Shipped</SectionTag>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(28px, 5vw, 48px)',
                fontWeight: 800,
                letterSpacing: -1.5,
                marginBottom: 16,
                color: 'var(--text)',
              }}>
                Projects
              </h1>
              <p style={{
                fontSize: 17,
                color: 'var(--text2)',
                maxWidth: 520,
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: 52,
              }}>
                From large-scale platforms to focused tools — real systems with real impact.
              </p>
            </RevealWrapper>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 20,
            }}>
              {PROJECTS.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILLS ──────────────────────────────────────────────────── */}
        <section style={{ padding: '60px 0 80px', borderTop: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>Tools of the Trade</SectionTag>
              <h2 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 800,
                letterSpacing: -1,
                marginBottom: 14,
                color: 'var(--text)',
              }}>
                Tech Stack
              </h2>
              <p style={{
                fontSize: 17,
                color: 'var(--text2)',
                maxWidth: 520,
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: 52,
              }}>
                Tools and technologies I use to build production systems.
              </p>
            </RevealWrapper>

            {/* Skill bars by category */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 32,
              marginBottom: 60,
            }}>
              {Object.entries(SKILLS).map(([category, skills], catIdx) => (
                <RevealWrapper key={category} delay={catIdx * 0.1}>
                  <GlassCard style={{ padding: 24 }}>
                    <p style={{
                      fontFamily: 'Syne, sans-serif',
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 20,
                      color: 'var(--text)',
                    }}>
                      {category}
                    </p>
                    {skills.map((skill, i) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={catIdx * 0.1 + i * 0.08}
                      />
                    ))}
                  </GlassCard>
                </RevealWrapper>
              ))}
            </div>

            {/* Badge cloud */}
            <RevealWrapper>
              <p style={{
                fontSize: 11,
                fontFamily: 'JetBrains Mono, monospace',
                color: 'var(--text3)',
                letterSpacing: 2,
                marginBottom: 24,
                textTransform: 'uppercase',
              }}>
                Full Technology Index
              </p>
            </RevealWrapper>

            {Object.entries(SKILL_BADGES).map(([category, badges], ci) => (
              <RevealWrapper key={category} delay={ci * 0.05}>
                <div style={{ marginBottom: 20 }}>
                  <p style={{
                    fontSize: 12,
                    color: 'var(--text3)',
                    fontFamily: 'JetBrains Mono, monospace',
                    marginBottom: 10,
                    letterSpacing: 0.5,
                  }}>
                    {category}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {badges.map(b => <Chip key={b}>{b}</Chip>)}
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
