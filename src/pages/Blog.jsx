import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react'
import { BLOG_POSTS } from '../data'
import { PageTransition, SectionTag, RevealWrapper } from '../components/ui'

// ── Blog listing ─────────────────────────────────────────────────────────────
export function BlogList() {
  const [activeTag, setActiveTag] = useState('All')

  const allTags = ['All', ...new Set(BLOG_POSTS.flatMap(p => p.tags))]
  const filtered = activeTag === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.tags.includes(activeTag))

  return (
    <PageTransition>
      <div style={{ paddingTop: 80 }}>
        <section style={{ padding: '80px 0 40px' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
            <RevealWrapper>
              <SectionTag>Writing</SectionTag>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(28px, 5vw, 48px)',
                fontWeight: 800,
                letterSpacing: -1.5,
                marginBottom: 16,
                color: 'var(--text)',
              }}>
                Engineering Blog
              </h1>
              <p style={{
                fontSize: 17,
                color: 'var(--text2)',
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: 40,
              }}>
                Deep dives into real-time systems, Rails internals, CI/CD, and lessons learned shipping production software.
              </p>
            </RevealWrapper>

            {/* Tag filter */}
            <RevealWrapper delay={0.1}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 52 }}>
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(tag)}
                    style={{
                      background: activeTag === tag ? 'var(--accent)' : 'var(--surface)',
                      border: `1px solid ${activeTag === tag ? 'var(--accent)' : 'var(--border)'}`,
                      color: activeTag === tag ? '#fff' : 'var(--text2)',
                      padding: '5px 14px',
                      borderRadius: 99,
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </RevealWrapper>
          </div>
        </section>

        <section style={{ padding: '0 0 100px' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
            {filtered.map((post, i) => (
              <RevealWrapper key={post.id} delay={i * 0.08}>
                <Link
                  to={`/blog/${post.id}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    style={{
                      borderTop: '1px solid var(--border)',
                      padding: '36px 0',
                      transition: 'all 0.2s',
                    }}
                    className="blog-card-hover"
                  >
                    {/* Tags */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                      {post.tags.map(t => (
                        <span
                          key={t}
                          style={{
                            fontSize: 11,
                            color: 'var(--accent2)',
                            fontFamily: 'JetBrains Mono, monospace',
                            fontWeight: 500,
                            background: 'rgba(99,102,241,0.1)',
                            padding: '2px 8px',
                            borderRadius: 4,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h2 style={{
                      fontFamily: 'Syne, sans-serif',
                      fontSize: 'clamp(18px, 3vw, 24px)',
                      fontWeight: 700,
                      letterSpacing: -0.5,
                      color: 'var(--text)',
                      marginBottom: 8,
                      lineHeight: 1.3,
                      transition: 'color 0.2s',
                    }}>
                      {post.title}
                    </h2>

                    {/* Subtitle */}
                    <p style={{
                      fontSize: 14.5,
                      color: 'var(--text3)',
                      marginBottom: 14,
                      fontStyle: 'italic',
                    }}>
                      {post.subtitle}
                    </p>

                    {/* Excerpt */}
                    <p style={{
                      fontSize: 15,
                      color: 'var(--text2)',
                      lineHeight: 1.7,
                      marginBottom: 20,
                    }}>
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text3)' }}>
                        <Calendar size={12} /> {post.date}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text3)' }}>
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealWrapper>
            ))}

            {filtered.length === 0 && (
              <p style={{ color: 'var(--text3)', padding: '40px 0', textAlign: 'center' }}>
                No posts for this tag yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

// ── Blog post renderer ────────────────────────────────────────────────────────
function renderMarkdown(content) {
  return content
    .split('\n')
    .map((line, i) => {
      if (line.startsWith('## ')) return `<h2>${line.slice(3)}</h2>`
      if (line.startsWith('### ')) return `<h3>${line.slice(4)}</h3>`
      if (line.startsWith('- ')) return `<li>${line.slice(2)}</li>`
      if (line.startsWith('```')) return line === '```' ? '</pre>' : `<pre><code>`
      if (line.match(/^\|.+\|$/)) return `<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;margin-bottom:1.4rem">${line}</table></div>`
      if (line.trim() === '') return '<br/>'
      // Inline code
      let rendered = line.replace(/`([^`]+)`/g, '<code>$1</code>')
      // Bold
      rendered = rendered.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      return `<p>${rendered}</p>`
    })
    .join('\n')
    .replace(/<\/pre>\n<pre><code>/g, '\n')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
}

export function BlogPost() {
  const { id } = useParams()
  const post = BLOG_POSTS.find(p => p.id === id)

  if (!post) return (
    <PageTransition>
      <div style={{ paddingTop: 160, textAlign: 'center', color: 'var(--text2)' }}>
        Post not found. <Link to="/blog" style={{ color: 'var(--accent2)' }}>← Back to blog</Link>
      </div>
    </PageTransition>
  )

  return (
    <PageTransition>
      <div style={{ paddingTop: 80 }}>
        {/* Hero */}
        <section style={{
          padding: '70px 0 50px',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div
            className="orb"
            style={{ width: 400, height: 400, background: 'var(--accent)', top: -200, right: -100, opacity: 0.07 }}
          />
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
            <Link
              to="/blog"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--text3)',
                textDecoration: 'none',
                fontSize: 13,
                marginBottom: 28,
                fontFamily: 'JetBrains Mono, monospace',
                transition: 'color 0.2s',
              }}
            >
              <ArrowLeft size={13} /> blog
            </Link>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {post.tags.map(t => (
                <span key={t} style={{
                  fontSize: 11,
                  color: 'var(--accent2)',
                  fontFamily: 'JetBrains Mono, monospace',
                  background: 'rgba(99,102,241,0.1)',
                  padding: '2px 8px',
                  borderRadius: 4,
                }}>
                  {t}
                </span>
              ))}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(24px, 5vw, 42px)',
                fontWeight: 800,
                letterSpacing: -1.5,
                lineHeight: 1.15,
                marginBottom: 14,
                color: 'var(--text)',
              }}
            >
              {post.title}
            </motion.h1>

            <p style={{
              fontSize: 16,
              color: 'var(--text3)',
              fontStyle: 'italic',
              marginBottom: 28,
            }}>
              {post.subtitle}
            </p>

            {/* Author + meta */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              flexWrap: 'wrap',
            }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent3), var(--accent2))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                color: '#fff',
              }}>
                SG
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 1 }}>
                  Shobhit Gupta
                </p>
                <p style={{ fontSize: 12, color: 'var(--text3)' }}>
                  Full Stack Engineer · TCS
                </p>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 16 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text3)' }}>
                  <Calendar size={12} /> {post.date}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text3)' }}>
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section style={{ padding: '60px 0 100px' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
            />

            {/* Back link */}
            <div style={{ marginTop: 60, paddingTop: 40, borderTop: '1px solid var(--border)' }}>
              <Link
                to="/blog"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--accent2)',
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                <ArrowLeft size={14} /> All posts
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
