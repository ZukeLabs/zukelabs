import React from 'react'
import LogoMark from './LogoMark'

const NAV_ITEMS = [
  { icon: '◈', label: 'Overview' },
  { icon: '⟁', label: 'Projects' },
  { icon: '⬡', label: 'Team' },
]

function SidebarContent({ activeNav, onNavChange, user, onLogout, onClose }) {
  return (
    <>
      {/* Logo */}
      <div style={{ padding: '0 20px 28px', borderBottom: '1px solid var(--color-border)' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <LogoMark size={26} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 15,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
          }}>
            ZukeLabs
          </span>
        </a>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'var(--color-text-muted)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginTop: 6,
        }}>
          Hey there, Zuken!
        </div>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.label}
            onClick={() => { onNavChange(item.label); onClose?.() }}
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
            <img src={user.avatar} alt="" referrerPolicy="no-referrer" style={{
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
          onClick={onLogout}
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
    </>
  )
}

export default function DashboardSidebar({ activeNav, onNavChange, user, onLogout, mobileOpen, onMobileClose }) {
  return (
    <>
      <style>{`
        .dash-sidebar {
          width: 220px;
          background: var(--color-bg-raised);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          padding: 24px 0;
          flex-shrink: 0;
          position: sticky;
          top: 0;
          height: 100vh;
        }
        .dash-mobile-overlay {
          display: none;
        }
        @media (max-width: 768px) {
          .dash-sidebar {
            display: none;
          }
          .dash-mobile-overlay {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 50;
          }
          .dash-overlay-backdrop {
            position: absolute;
            inset: 0;
            background: rgba(6, 7, 9, 0.75);
          }
          .dash-overlay-panel {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 260px;
            background: var(--color-bg-raised);
            border-right: 1px solid var(--color-border);
            display: flex;
            flex-direction: column;
            padding: 24px 0;
            animation: slideInLeft 200ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          @keyframes slideInLeft {
            from { transform: translateX(-100%); }
            to   { transform: translateX(0); }
          }
        }
      `}</style>

      {/* Desktop sidebar */}
      <aside className="dash-sidebar">
        <SidebarContent
          activeNav={activeNav}
          onNavChange={onNavChange}
          user={user}
          onLogout={onLogout}
        />
      </aside>

      {/* Mobile overlay drawer */}
      {mobileOpen && (
        <div className="dash-mobile-overlay">
          <div className="dash-overlay-backdrop" onClick={onMobileClose} />
          <div className="dash-overlay-panel">
            <SidebarContent
              activeNav={activeNav}
              onNavChange={onNavChange}
              user={user}
              onLogout={onLogout}
              onClose={onMobileClose}
            />
          </div>
        </div>
      )}
    </>
  )
}
