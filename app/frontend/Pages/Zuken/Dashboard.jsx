import React, { useState, useEffect } from 'react'
import { router } from '@inertiajs/react'
import LogoMark from '../../components/LogoMark'
import DashboardSidebar from '../../components/DashboardSidebar'
import Overview from './Overview'
import Projects from './Projects'
import Team from './Team'

// ── Dashboard ────────────────────────────────────────────────────────────────

const TABS = ['Overview', 'Projects', 'Team']
const getTabFromHash = () => {
  const hash = window.location.hash.slice(1)
  return TABS.includes(hash) ? hash : 'Overview'
}

export default function Dashboard({ user, members = [], projects = [] }) {
  const [activeNav, setActiveNav] = useState(getTabFromHash)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavChange = (tab) => {
    setActiveNav(tab)
    window.location.hash = tab
  }

  useEffect(() => {
    const poll = () => {
      if (!document.hidden) router.reload({ only: ['projects', 'members'] })
    }
    const id = setInterval(poll, 30_000)
    return () => clearInterval(id)
  }, [])

  const handleLogout = () => {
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
      <DashboardSidebar
        activeNav={activeNav}
        onNavChange={handleNavChange}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Mobile top bar */}
        <div className="dash-mobile-topbar" style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          height: 56,
          background: 'var(--color-bg-raised)',
          borderBottom: '1px solid var(--color-border)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <LogoMark size={22} />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}>
              ZukeLabs
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(true)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              color: 'var(--color-text-secondary)',
            }}
            aria-label="Open menu"
          >
            <span style={{ display: 'block', width: 20, height: 2, background: 'currentColor', borderRadius: 1 }} />
            <span style={{ display: 'block', width: 20, height: 2, background: 'currentColor', borderRadius: 1 }} />
            <span style={{ display: 'block', width: 14, height: 2, background: 'currentColor', borderRadius: 1 }} />
          </button>
        </div>

        {/* Page content */}
        <main className="dash-main" style={{ flex: 1, padding: '36px 40px', overflowY: 'auto' }}>
          {activeNav === 'Overview' && <Overview user={user} />}
          {activeNav === 'Projects' && <Projects projects={projects} />}
          {activeNav === 'Team' && <Team members={members} />}
        </main>
      </div>

      <style>{`
        .dash-mobile-topbar { display: none; }
        @media (max-width: 768px) {
          .dash-mobile-topbar { display: flex; }
          .dash-main { padding: 24px 20px !important; }
        }
      `}</style>
    </div>
  )
}
