import React, { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'About', href: '#about' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        fontFamily: 'var(--font-display)',
        transition: 'background var(--transition-base), border-color var(--transition-base)',
        background: scrolled ? 'var(--color-bg-raised)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      }}
    >
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 28,
            height: 28,
            background: 'var(--color-acid)',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13L8 3L13 13H10L8 9L6 13H3Z" fill="var(--color-text-inverse)" />
            </svg>
          </span>
          <span style={{
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
          }}>
            Zuke<span style={{ color: 'var(--color-acid)' }}>Labs</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <ul style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0 }}
              className="nav-desktop-links">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} style={{
                  textDecoration: 'none',
                  color: 'var(--color-text-secondary)',
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.01em',
                  transition: 'color var(--transition-base)',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--color-text-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-text-secondary)'}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            style={{
              background: 'var(--color-acid)',
              color: 'var(--color-text-inverse)',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 13,
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              textDecoration: 'none',
              letterSpacing: '0.02em',
              transition: 'background var(--transition-base), transform var(--transition-base)',
            }}
            onMouseEnter={e => { e.target.style.background = 'var(--color-acid-dim)'; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.background = 'var(--color-acid)'; e.target.style.transform = 'translateY(0)' }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
