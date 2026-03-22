import React from 'react'

// Usage: <Badge bg="rgba(163,230,53,0.12)" color="var(--color-acid)" label="Ongoing" />
export default function Badge({ bg, color, label }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: 4,
      background: bg,
      color,
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    }}>
      {label}
    </span>
  )
}
