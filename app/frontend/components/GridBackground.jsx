import React from 'react'

/**
 * Full-bleed CSS grid line background.
 *
 * Props:
 *   fixed      — use position:fixed instead of position:absolute (default: false)
 *   radialGlow — add a centred acid radial gradient over the grid (default: false)
 *   parallax   — read --mx / --my CSS vars from the parent for a mouse-move effect (default: false)
 */
export default function GridBackground({ fixed = false, radialGlow = false, parallax = false }) {
  return (
    <div style={{
      position: fixed ? 'fixed' : 'absolute',
      inset: 0,
      zIndex: 0,
      backgroundImage: radialGlow
        ? `radial-gradient(circle at 50% 50%, rgba(202,255,51,0.12) 0%, transparent 60%),
           linear-gradient(var(--color-grid-line) 1px, transparent 1px),
           linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px)`
        : `linear-gradient(var(--color-grid-line) 1px, transparent 1px),
           linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px)`,
      backgroundSize: radialGlow ? '100% 100%, 60px 60px, 60px 60px' : '60px 60px',
      ...(parallax && {
        transform: 'translate(calc(var(--mx) * 0.3), calc(var(--my) * 0.3))',
        transition: 'transform 0.1s linear',
      }),
      pointerEvents: 'none',
    }} />
  )
}
