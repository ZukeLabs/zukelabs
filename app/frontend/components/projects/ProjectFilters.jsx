import React from 'react'
import { FILTERS } from './constants'

function countFor(filter, projects) {
  if (filter === 'Ongoing')     return projects.filter(p => p.status === 'ongoing').length
  if (filter === 'Completed')   return projects.filter(p => p.status === 'completed').length
  if (filter === 'Inhouse')     return projects.filter(p => p.project_type === 'inhouse').length
  if (filter === 'Consultancy') return projects.filter(p => p.project_type === 'consultancy').length
  return null
}

export default function ProjectFilters({ active, onChange, projects }) {
  return (
    <div style={{ display: 'flex', gap: 4, marginBottom: 20, flexWrap: 'wrap' }}>
      {FILTERS.map(f => {
        const count = countFor(f, projects)
        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            style={{
              padding: '5px 14px',
              borderRadius: 6,
              border: active === f ? '1px solid var(--color-acid)' : '1px solid var(--color-border)',
              background: active === f ? 'rgba(163,230,53,0.1)' : 'transparent',
              color: active === f ? 'var(--color-acid)' : 'var(--color-text-muted)',
              fontFamily: 'var(--font-mono)', fontSize: 11,
              cursor: 'pointer',
            }}
          >
            {f}
            {count !== null && (
              <span style={{ marginLeft: 5, opacity: 0.6 }}>{count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
