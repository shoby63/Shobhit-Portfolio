import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send, FileDown, Check } from 'lucide-react'
import { PageTransition, SectionTag, RevealWrapper, GlassCard } from '../components/ui'

const SOCIAL_LINKS = [
  {
    icon: <Github size={18} />,
    label: 'GitHub',
    handle: '@shobhitgupta',
    href: 'https://github.com/shoby63',
    desc: 'Open source & side projects',
  },
  {
    icon: <Linkedin size={18} />,
    label: 'LinkedIn',
    handle: 'Shobhit Gupta',
    href: 'https://www.linkedin.com/in/shobhit-gupta-46873021b/',
    desc: 'Professional network',
  },
  {
    icon: <Mail size={18} />,
    label: 'Email',
    handle: 'shobhitgpta6386@gmail.com',
    href: 'mailto:shobhitgpta6386@gmail.com',
    desc: 'Direct line — best for opportunities',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission delay
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <div style={{ paddingTop: 80 }}>
        <section style={{ padding: '80px 0 40px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>Contact</SectionTag>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(28px, 5vw, 48px)',
                fontWeight: 800,
                letterSpacing: -1.5,
                marginBottom: 16,
                color: 'var(--text)',
              }}>
                Let's Talk
              </h1>
              <p style={{
                fontSize: 17,
                color: 'var(--text2)',
                maxWidth: 500,
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: 60,
              }}>
                Open to senior engineering roles, interesting technical problems, and builders who care about craft.
              </p>
            </RevealWrapper>
          </div>
        </section>

        <section style={{ padding: '0 0 100px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 48,
              alignItems: 'start',
            }}>

              {/* ── Left: social + availability ── */}
              <div>
                <RevealWrapper>
                  {/* Availability banner */}
                  <div style={{
                    background: 'rgba(34,197,94,0.08)',
                    border: '1px solid rgba(34,197,94,0.2)',
                    borderRadius: 12,
                    padding: '16px 20px',
                    marginBottom: 32,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}>
                    <span style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--green)',
                      display: 'block',
                      animation: 'pulse-dot 2s ease-in-out infinite',
                      flexShrink: 0,
                    }} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--green)', marginBottom: 2 }}>
                        Open to Opportunities
                      </p>
                      <p style={{ fontSize: 13, color: 'var(--text3)' }}>
                        Senior / Lead Full Stack roles · Full-time preferred
                      </p>
                    </div>
                  </div>
                </RevealWrapper>

                {/* Social links */}
                {SOCIAL_LINKS.map((s, i) => (
                  <RevealWrapper key={s.label} delay={i * 0.08}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none', display: 'block', marginBottom: 12 }}
                    >
                      <GlassCard style={{ padding: '18px 22px', transition: 'border-color 0.2s, transform 0.2s' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                          <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            background: 'var(--surface2)',
                            border: '1px solid var(--border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent2)',
                            flexShrink: 0,
                          }}>
                            {s.icon}
                          </div>
                          <div style={{ flex: 1 }}>
                            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 1 }}>
                              {s.label}
                            </p>
                            <p style={{ fontSize: 12.5, color: 'var(--text3)' }}>{s.desc}</p>
                          </div>
                          <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace' }}>
                            {s.handle}
                          </span>
                        </div>
                      </GlassCard>
                    </a>
                  </RevealWrapper>
                ))}

                {/* Resume download */}
                <RevealWrapper delay={0.3}>
                  <a
                    href="/resume.pdf"
                    download
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: '16px 22px',
                      marginTop: 12,
                      textDecoration: 'none',
                      color: 'var(--text2)',
                      fontSize: 14,
                      fontWeight: 500,
                      transition: 'all 0.2s',
                    }}
                  >
                    <FileDown size={16} style={{ color: 'var(--accent2)' }} />
                    Download Resume (PDF)
                  </a>
                </RevealWrapper>
              </div>

              {/* ── Right: contact form ── */}
              <RevealWrapper delay={0.15}>
                <GlassCard style={{ padding: 32 }}>
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{ textAlign: 'center', padding: '40px 0' }}
                    >
                      <div style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: 'rgba(34,197,94,0.12)',
                        border: '1px solid rgba(34,197,94,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px',
                      }}>
                        <Check size={24} style={{ color: 'var(--green)' }} />
                      </div>
                      <h3 style={{
                        fontFamily: 'Syne, sans-serif',
                        fontSize: 22,
                        fontWeight: 700,
                        color: 'var(--text)',
                        marginBottom: 8,
                      }}>
                        Message sent!
                      </h3>
                      <p style={{ color: 'var(--text2)', fontSize: 15 }}>
                        I'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <p style={{
                        fontFamily: 'Syne, sans-serif',
                        fontWeight: 700,
                        fontSize: 18,
                        color: 'var(--text)',
                        marginBottom: 24,
                      }}>
                        Send a message
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                        <div>
                          <label style={{ fontSize: 13, color: 'var(--text3)', display: 'block', marginBottom: 7 }}>
                            Name
                          </label>
                          <input
                            className="form-input"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            required
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: 13, color: 'var(--text3)', display: 'block', marginBottom: 7 }}>
                            Email
                          </label>
                          <input
                            className="form-input"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            required
                          />
                        </div>
                      </div>

                      <div style={{ marginBottom: 14 }}>
                        <label style={{ fontSize: 13, color: 'var(--text3)', display: 'block', marginBottom: 7 }}>
                          Subject
                        </label>
                        <input
                          className="form-input"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="Job opportunity / Collaboration / Just saying hi"
                          required
                        />
                      </div>

                      <div style={{ marginBottom: 24 }}>
                        <label style={{ fontSize: 13, color: 'var(--text3)', display: 'block', marginBottom: 7 }}>
                          Message
                        </label>
                        <textarea
                          className="form-input"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell me about the role, project, or idea..."
                          rows={5}
                          required
                          style={{ resize: 'vertical', lineHeight: 1.6 }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        style={{
                          width: '100%',
                          background: loading ? 'var(--surface2)' : 'var(--accent)',
                          color: loading ? 'var(--text3)' : '#fff',
                          border: 'none',
                          borderRadius: 10,
                          padding: '13px 24px',
                          fontSize: 15,
                          fontWeight: 600,
                          cursor: loading ? 'not-allowed' : 'pointer',
                          fontFamily: 'DM Sans, sans-serif',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                        }}
                      >
                        {loading ? (
                          <>Sending...</>
                        ) : (
                          <><Send size={15} /> Send Message</>
                        )}
                      </button>
                    </form>
                  )}
                </GlassCard>
              </RevealWrapper>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
