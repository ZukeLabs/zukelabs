import React, { useEffect, useRef, useState } from 'react'
import Nav from '../components/Nav'

/* ─── Reusable badge label ─────────────────────────────────────────── */
function Eyebrow({ children, color = 'var(--color-acid)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
      <span style={{
        display: 'inline-block', width: 6, height: 6,
        borderRadius: '50%', background: color, flexShrink: 0,
      }} />
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        color,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}>{children}</span>
    </div>
  )
}

/* ─── Services section ─────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: '◈',
    title: 'Custom Software Development',
    desc: 'We design and build full-stack applications tailored to your business — from MVPs to enterprise-scale platforms.',
    color: 'var(--color-purple)',
    bg: 'var(--color-purple-muted)',
  },
  {
    icon: '⬡',
    title: 'Mobile App Development',
    desc: 'iOS and Android apps that feel native, perform flawlessly, and keep users coming back.',
    color: 'var(--color-blue)',
    bg: 'var(--color-blue-muted)',
  },
  {
    icon: '◎',
    title: 'Cloud & Infrastructure',
    desc: 'We architect, migrate, and optimise cloud-native infrastructure — built to scale, designed for resilience.',
    color: 'var(--color-acid)',
    bg: 'var(--color-acid-muted)',
  },
  {
    icon: '▣',
    title: 'Product Strategy & Design',
    desc: 'From discovery workshops to pixel-perfect interfaces — we help you figure out what to build and make it beautiful.',
    color: 'var(--color-coral)',
    bg: 'var(--color-coral-muted)',
  },
  {
    icon: '⟁',
    title: 'AI & Automation',
    desc: 'Integrate LLMs, computer vision, and intelligent workflows into your product stack.',
    color: 'var(--color-purple)',
    bg: 'var(--color-purple-muted)',
  },
  {
    icon: '◇',
    title: 'Tech Due Diligence',
    desc: 'Pre-acquisition audits, architecture reviews, and engineering health checks for investors and leadership teams.',
    color: 'var(--color-blue)',
    bg: 'var(--color-blue-muted)',
  },
]

/* ─── Products section ─────────────────────────────────────────────── */
const PRODUCTS = [
  {
    tag: 'SaaS',
    name: 'FlowDesk',
    tagline: 'Customer support, reinvented.',
    desc: 'An AI-first helpdesk platform that resolves tickets faster, surfaces insights instantly, and keeps your team in flow.',
    status: 'Live',
    statusColor: 'var(--color-success)',
    accent: 'var(--color-acid)',
  },
  {
    tag: 'Dev Tool',
    name: 'Stackblip',
    tagline: 'Observe every service, effortlessly.',
    desc: 'A lightweight observability layer for distributed systems. Traces, metrics, and alerts — unified in one clean interface.',
    status: 'Beta',
    statusColor: 'var(--color-warning)',
    accent: 'var(--color-blue)',
  },
  {
    tag: 'Platform',
    name: 'Luma Forms',
    tagline: 'Forms that convert.',
    desc: 'Drag-and-drop form builder with conditional logic, payments, and analytics baked in. No code required.',
    status: 'Coming Soon',
    statusColor: 'var(--color-text-muted)',
    accent: 'var(--color-coral)',
  },
]

/* ─── Values section ─────────────────────────────────────────────────── */
const VALUES = [
  { num: '01', title: 'Quality over velocity', desc: 'We ship fast — but never at the cost of craft. Every line of code is something we\'re proud to put our name on.' },
  { num: '02', title: 'Radical transparency', desc: 'No black boxes. You see the work in progress, the trade-offs we made, and why we made them.' },
  { num: '03', title: 'Long-term thinking', desc: 'We build software meant to last — and relationships meant to last even longer.' },
  { num: '04', title: 'Curiosity-driven', desc: 'We\'re not just coders for hire. We\'re technologists who love the craft and stay ahead of the curve.' },
]

/* ─── Stats ─────────────────────────────────────────────────────────── */
const STATS = [
  { val: '50+', label: 'Projects delivered' },
  { val: '30+', label: 'Happy clients' },
  { val: '3', label: 'Own products' },
  { val: '100%', label: 'Remote-first team' },
]

/* ─── Card ──────────────────────────────────────────────────────────── */
function ServiceCard({ service }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--color-bg-card-hover)' : 'var(--color-bg-card)',
        border: `1px solid ${hovered ? 'var(--color-border-acid)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '28px 28px 32px',
        cursor: 'default',
        transition: 'background var(--transition-base), border-color var(--transition-base), transform var(--transition-base)',
        transform: hovered ? 'translateY(-3px)' : 'none',
      }}
    >
      <div style={{
        width: 44, height: 44,
        background: service.bg,
        borderRadius: 'var(--radius-md)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20, marginBottom: 20,
        color: service.color,
      }}>
        {service.icon}
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 17,
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        marginBottom: 10,
        lineHeight: 1.3,
      }}>
        {service.title}
      </h3>
      <p style={{
        fontSize: 14,
        color: 'var(--color-text-secondary)',
        lineHeight: 1.7,
      }}>
        {service.desc}
      </p>
    </div>
  )
}

/* ─── Product Card ──────────────────────────────────────────────────── */
function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--color-bg-card)',
        border: `1px solid ${hovered ? product.accent + '4D' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-xl)',
        padding: '36px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color var(--transition-base), transform var(--transition-base)',
        transform: hovered ? 'translateY(-4px)' : 'none',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: product.accent,
        opacity: hovered ? 1 : 0.4,
        transition: 'opacity var(--transition-base)',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          fontWeight: 500,
          color: product.accent,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          background: product.accent + '1A',
          padding: '3px 10px',
          borderRadius: 'var(--radius-full)',
        }}>
          {product.tag}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: product.statusColor,
          letterSpacing: '0.08em',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: product.statusColor, display: 'inline-block' }} />
          {product.status}
        </span>
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26,
        fontWeight: 800,
        color: 'var(--color-text-primary)',
        letterSpacing: '-0.02em',
        marginBottom: 4,
      }}>
        {product.name}
      </h3>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 13,
        fontWeight: 500,
        color: product.accent,
        marginBottom: 16,
      }}>
        {product.tagline}
      </p>
      <p style={{
        fontSize: 14,
        color: 'var(--color-text-secondary)',
        lineHeight: 1.7,
      }}>
        {product.desc}
      </p>
    </div>
  )
}

/* ─── Main Page ─────────────────────────────────────────────────────── */
export default function Home() {
  const heroRef = useRef(null)

  // Parallax mouse effect on hero grid
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      hero.style.setProperty('--mx', `${x}px`)
      hero.style.setProperty('--my', `${y}px`)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div style={{ background: 'var(--color-bg-base)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Nav />

      {/* ═══ HERO ══════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '120px 32px 80px',
          position: 'relative',
          '--mx': '0px',
          '--my': '0px',
        }}
      >
        {/* Grid background */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(202,255,51,0.05) 0%, transparent 60%),
            linear-gradient(var(--color-grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 60px 60px, 60px 60px',
          transform: 'translate(calc(var(--mx) * 0.3), calc(var(--my) * 0.3))',
          transition: 'transform 0.1s linear',
        }} />

        {/* Glow blob */}
        <div style={{
          position: 'absolute',
          top: '30%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600, height: 400,
          background: 'radial-gradient(ellipse, rgba(202,255,51,0.08) 0%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800 }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--color-acid)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              background: 'var(--color-acid-muted)',
              border: '1px solid rgba(202,255,51,0.2)',
              padding: '5px 16px',
              borderRadius: 'var(--radius-full)',
            }}>
              Build · Ship · Scale
            </span>
          </div>

          {/* Main headline */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 8vw, 88px)',
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            color: 'var(--color-text-primary)',
            marginBottom: 28,
          }}>
            Software that{' '}
            <span style={{
              color: 'var(--color-acid)',
              display: 'inline-block',
              position: 'relative',
            }}>
              moves
              <svg
                style={{ position: 'absolute', bottom: -6, left: 0, width: '100%' }}
                viewBox="0 0 200 8" fill="none" preserveAspectRatio="none"
              >
                <path d="M0 6 Q50 2 100 6 Q150 10 200 6" stroke="var(--color-acid)" strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
            {' '}business forward.
          </h1>

          <p style={{
            fontSize: 18,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            maxWidth: 540,
            margin: '0 auto 44px',
            fontFamily: 'var(--font-body)',
          }}>
            ZukeLabs builds world-class software products and partners with companies
            to design, develop, and ship technology that matters.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#services"
              style={{
                background: 'var(--color-acid)',
                color: 'var(--color-text-inverse)',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 14,
                padding: '14px 32px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                transition: 'background var(--transition-base), transform var(--transition-base)',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-acid-dim)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-acid)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Our Services
              <span style={{ fontSize: 16 }}>↓</span>
            </a>
            <a
              href="#products"
              style={{
                background: 'transparent',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 14,
                padding: '14px 32px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                border: '1px solid var(--color-border-strong)',
                transition: 'border-color var(--transition-base), transform var(--transition-base)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-text-secondary)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border-strong)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              See our products →
            </a>
          </div>

          {/* Stats row */}
          <div style={{
            display: 'flex', gap: 0, justifyContent: 'center', marginTop: 72,
            borderTop: '1px solid var(--color-border)',
            paddingTop: 36,
            flexWrap: 'wrap',
          }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '0 40px',
                borderRight: i < STATS.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 32,
                  fontWeight: 800,
                  color: 'var(--color-acid)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: 6,
                }}>{s.val}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--color-text-muted)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ══════════════════════════════════════════════════ */}
      <section id="services" style={{
        padding: '100px 32px',
        background: 'var(--color-bg-raised)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 600, marginBottom: 64 }}>
            <Eyebrow color="var(--color-purple)">What we do</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 5vw, 52px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--color-text-primary)',
              marginBottom: 20,
            }}>
              Consultancy services<br />
              <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>built around your goals.</span>
            </h2>
            <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              Whether you need a team to build a product from scratch or an expert lens on your existing architecture,
              we bring the depth and speed to make it happen.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 20,
          }}>
            {SERVICES.map((s, i) => <ServiceCard key={i} service={s} />)}
          </div>

          <div style={{ marginTop: 52, display: 'flex', justifyContent: 'center' }}>
            <a href="#contact" style={{
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--color-acid)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              borderBottom: '1px solid rgba(202,255,51,0.3)',
              paddingBottom: 2,
              transition: 'gap var(--transition-base)',
            }}
            onMouseEnter={e => e.currentTarget.style.gap = '12px'}
            onMouseLeave={e => e.currentTarget.style.gap = '8px'}
            >
              Discuss a project with us →
            </a>
          </div>
        </div>
      </section>

      {/* ═══ PRODUCTS ══════════════════════════════════════════════════ */}
      <section id="products" style={{ padding: '100px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 600, marginBottom: 64 }}>
            <Eyebrow color="var(--color-coral)">Our products</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 5vw, 52px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--color-text-primary)',
              marginBottom: 20,
            }}>
              Tools we build<br />
              <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>and use ourselves.</span>
            </h2>
            <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              Beyond client work, we invest in our own product line — software that solves real problems for real businesses.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
          }}>
            {PRODUCTS.map((p, i) => <ProductCard key={i} product={p} />)}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT / VALUES ════════════════════════════════════════════ */}
      <section id="about" style={{
        padding: '100px 32px',
        background: 'var(--color-bg-raised)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: 64,
            alignItems: 'start',
          }}>
            <div>
              <Eyebrow>About ZukeLabs</Eyebrow>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 5vw, 52px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--color-text-primary)',
                marginBottom: 24,
              }}>
                A team of builders<br />
                <span style={{ color: 'var(--color-acid)' }}>obsessed with craft.</span>
              </h2>
              <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: 20 }}>
                ZukeLabs was founded with a simple conviction: the best technology companies are built by people
                who care deeply about the work — not just the outcome.
              </p>
              <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
                We're a remote-first team of engineers, designers, and strategists who partner with startups and
                established companies alike — and build our own products on the side.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {VALUES.map((v, i) => (
                <div key={i} style={{
                  padding: '24px 0',
                  borderBottom: i < VALUES.length - 1 ? '1px solid var(--color-border)' : 'none',
                  display: 'flex',
                  gap: 20,
                  alignItems: 'flex-start',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--color-text-muted)',
                    letterSpacing: '0.05em',
                    flexShrink: 0,
                    marginTop: 3,
                  }}>
                    {v.num}
                  </span>
                  <div>
                    <h4 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 16,
                      fontWeight: 700,
                      color: 'var(--color-text-primary)',
                      marginBottom: 6,
                    }}>
                      {v.title}
                    </h4>
                    <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT CTA ═══════════════════════════════════════════════ */}
      <section id="contact" style={{
        padding: '100px 32px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute',
          bottom: '0%', left: '50%',
          transform: 'translate(-50%, 50%)',
          width: 800, height: 400,
          background: 'radial-gradient(ellipse, rgba(202,255,51,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 620, margin: '0 auto' }}>
          <Eyebrow>Let&apos;s work together</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: 'var(--color-text-primary)',
            marginBottom: 20,
          }}>
            Have a project in mind?<br />
            <span style={{ color: 'var(--color-acid)' }}>Let&apos;s talk.</span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 40 }}>
            Tell us about your product, your goals, and your timeline.
            We'll come back with a clear plan and honest answers.
          </p>
          <a
            href="mailto:hello@zukelabs.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'var(--color-acid)',
              color: 'var(--color-text-inverse)',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 15,
              padding: '16px 40px',
              borderRadius: 'var(--radius-full)',
              textDecoration: 'none',
              transition: 'background var(--transition-base), transform var(--transition-base)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-acid-dim)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-acid)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            hello@zukelabs.com
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* ═══ FOOTER ════════════════════════════════════════════════════ */}
      <footer style={{
        borderTop: '1px solid var(--color-border)',
        padding: '36px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 22, height: 22,
            background: 'var(--color-acid)',
            borderRadius: 4,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M3 13L8 3L13 13H10L8 9L6 13H3Z" fill="var(--color-text-inverse)" />
            </svg>
          </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 14,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
          }}>
            ZukeLabs
          </span>
        </div>

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--color-text-muted)',
          letterSpacing: '0.05em',
        }}>
          © {new Date().getFullYear()} ZukeLabs. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
