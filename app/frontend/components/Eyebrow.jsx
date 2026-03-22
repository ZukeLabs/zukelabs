import React from 'react'

export default function Eyebrow({ children, color = 'var(--color-acid)' }) {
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
