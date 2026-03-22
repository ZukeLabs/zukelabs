import React, { useState } from 'react'
import { router } from '@inertiajs/react'

function StatCard({ label, value, delta, accent }) {
  return (
    <div style={{
      background: 'var(--color-bg-card)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        color: 'var(--color-text-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: 12,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 32,
        fontWeight: 800,
        color: accent || 'var(--color-text-primary)',
        letterSpacing: '-0.03em',
        lineHeight: 1,
        marginBottom: 8,
      }}>
        {value}
      </div>
      {delta && (
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: delta.startsWith('+') ? 'var(--color-success)' : 'var(--color-text-muted)',
        }}>
          {delta} this month
        </div>
      )}
    </div>
  )
}

const NAV_ITEMS = [
  { icon: '◈', label: 'Overview', active: true },
  { icon: '⟁', label: 'Projects' },
  { icon: '◇', label: 'Products' },
  { icon: '⬡', label: 'Team' },
  { icon: '◎', label: 'Settings' },
]

export default function Dashboard({ user }) {
  const [activeNav, setActiveNav] = useState('Overview')

  const handleLogout = () => {
    // Send DELETE request for logout
    const form = document.createElement('form')
    form.method = 'POST'
    form.action = '/zuken/logout'
    const methodInput = document.createElement('input')
    methodInput.type = 'hidden'
    methodInput.name = '_method'
    methodInput.value = 'DELETE'
    form.appendChild(methodInput)
    const csrfInput = document.createElement('input')
    csrfInput.type = 'hidden'
    csrfInput.name = 'authenticity_token'
    csrfInput.value = document.querySelector('meta[name="csrf-token"]')?.content || ''
    form.appendChild(csrfInput)
    document.body.appendChild(form)
    form.submit()
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg-base)',
      display: 'flex',
      fontFamily: 'var(--font-body)',
    }}>
      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside style={{
        width: 220,
        background: 'var(--color-bg-raised)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}>
        {/* Logo */}
        <div style={{ padding: '0 20px 28px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              width: 26, height: 26,
              background: 'var(--color-acid)',
              borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3 13L8 3L13 13H10L8 9L6 13H3Z" fill="var(--color-text-inverse)" />
              </svg>
            </span>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}>
              ZukeLabs
            </span>
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--color-text-muted)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginTop: 6,
          }}>
            Zuken Portal
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                cursor: 'pointer',
                background: activeNav === item.label ? 'var(--color-acid-muted)' : 'transparent',
                color: activeNav === item.label ? 'var(--color-acid)' : 'var(--color-text-secondary)',
                fontFamily: 'var(--font-display)',
                fontSize: 13,
                fontWeight: activeNav === item.label ? 600 : 400,
                textAlign: 'left',
                width: '100%',
                transition: 'background var(--transition-base), color var(--transition-base)',
              }}
              onMouseEnter={e => {
                if (activeNav !== item.label) {
                  e.currentTarget.style.background = 'var(--color-bg-card)'
                  e.currentTarget.style.color = 'var(--color-text-primary)'
                }
              }}
              onMouseLeave={e => {
                if (activeNav !== item.label) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--color-text-secondary)'
                }
              }}
            >
              <span style={{ fontSize: 14, opacity: 0.8 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User + logout */}
        <div style={{ padding: '16px 16px 0', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            {user?.avatar ? (
              <img src={user.avatar} alt="" style={{
                width: 32, height: 32, borderRadius: '50%',
                border: '1px solid var(--color-border)',
              }} />
            ) : (
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--color-acid-muted)',
                border: '1px solid var(--color-border-acid)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: 13, fontWeight: 700,
                color: 'var(--color-acid)',
              }}>
                {user?.name?.charAt(0) || '?'}
              </div>
            )}
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
                {user?.name || 'Zuken'}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-muted)' }}>
                {user?.email || ''}
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '8px',
              background: 'transparent',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              transition: 'border-color var(--transition-base), color var(--transition-base)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-error)'; e.currentTarget.style.color = 'var(--color-error)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main content ─────────────────────────────────── */}
      <main style={{ flex: 1, padding: '36px 40px', overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--color-text-muted)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>
            Zuken Dashboard
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 28,
            fontWeight: 800,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
          }}>
            Good to see you, {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 16,
          marginBottom: 40,
        }}>
          <StatCard label="Active Projects" value="12" delta="+2" accent="var(--color-acid)" />
          <StatCard label="Clients" value="31" delta="+3" />
          <StatCard label="Tickets Open" value="8" accent="var(--color-coral)" />
          <StatCard label="Revenue MRR" value="$48k" delta="+12%" accent="var(--color-success)" />
        </div>

        {/* Recent activity */}
        <div style={{
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}>
              Recent Activity
            </h2>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--color-acid)',
              letterSpacing: '0.08em',
              cursor: 'pointer',
            }}>
              View all →
            </span>
          </div>

          {[
            { action: 'New project created', project: 'Acme Corp — Mobile App', time: '2h ago', dot: 'var(--color-acid)' },
            { action: 'FlowDesk deployment', project: 'v2.3.1 → production', time: '5h ago', dot: 'var(--color-success)' },
            { action: 'Contract signed', project: 'TechVentures — Cloud Migration', time: '1d ago', dot: 'var(--color-blue)' },
            { action: 'New support ticket', project: 'Stackblip — Beta feedback', time: '2d ago', dot: 'var(--color-coral)' },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              borderBottom: i < 3 ? '1px solid var(--color-border)' : 'none',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: item.dot, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>
                  {item.action}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)' }}>
                  {item.project}
                </div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-muted)' }}>
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
