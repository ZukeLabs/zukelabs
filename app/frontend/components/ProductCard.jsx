import React, { useState } from 'react'

export default function ProductCard({ product }) {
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
