import React, { useState } from 'react'

export default function ServiceCard({ service }) {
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
