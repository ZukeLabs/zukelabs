import React from 'react'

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

export default function Overview({ user }) {
  return (
    <>
      <div style={{ marginBottom: 36 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--color-text-muted)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 8,
        }}>
          Zuke Labs Dashboard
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

      <div style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
      </div>
    </>
  )
}
