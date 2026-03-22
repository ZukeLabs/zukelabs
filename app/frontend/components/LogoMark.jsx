import React from 'react'

export default function LogoMark({ size = 28 }) {
  const radius = Math.round(size / 4.5)
  const iconSize = Math.round(size * 0.57)
  return (
    <span style={{
      width: size,
      height: size,
      background: 'var(--color-acid)',
      borderRadius: radius,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}>
      <svg width={iconSize} height={iconSize} viewBox="0 0 16 16" fill="none">
        <path d="M3 13L8 3L13 13H10L8 9L6 13H3Z" fill="var(--color-text-inverse)" />
      </svg>
    </span>
  )
}
