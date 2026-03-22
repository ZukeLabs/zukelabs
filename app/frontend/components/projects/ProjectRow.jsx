import React from 'react'
import Badge from '../Badge'
import { formatDate, formatCurrency } from '../../utils/format'
import { STATUS_COLORS, TYPE_COLORS } from './constants'

export default function ProjectRow({ project, onEdit, onDelete, last }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 16,
      padding: '16px 24px',
      borderBottom: last ? 'none' : '1px solid var(--color-border)',
      alignItems: 'start',
    }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            {project.name}
          </span>
          <Badge {...TYPE_COLORS[project.project_type]} />
          <Badge {...STATUS_COLORS[project.status]} />
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '4px 20px',
          fontFamily: 'var(--font-mono)', fontSize: 11,
          color: 'var(--color-text-muted)',
          marginBottom: project.tech_stack?.length ? 8 : 0,
        }}>
          {project.backend_host && <span>BE: {project.backend_host}</span>}
          {project.frontend_host && <span>FE: {project.frontend_host}</span>}
          {project.monthly_cost != null && project.monthly_cost !== '' && (
            <span style={{ color: 'var(--color-success)' }}>{formatCurrency(project.monthly_cost, { suffix: '/mo' })}</span>
          )}
          {project.started_at && (
            <span>
              {formatDate(project.started_at)}
              {project.finished_at ? ` → ${formatDate(project.finished_at)}` : ' → present'}
            </span>
          )}
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-blue)', textDecoration: 'none' }}>
              GitHub ↗
            </a>
          )}
          {project.secrets_location && <span>🔑 {project.secrets_location}</span>}
        </div>

        {project.tech_stack?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {project.tech_stack.map(t => (
              <span key={t} style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                padding: '2px 7px',
                background: 'var(--color-bg-base)',
                border: '1px solid var(--color-border)',
                borderRadius: 4,
                color: 'var(--color-text-secondary)',
              }}>
                {t}
              </span>
            ))}
          </div>
        )}

        {project.notes && (
          <div style={{
            marginTop: 8,
            fontFamily: 'var(--font-body)', fontSize: 12,
            color: 'var(--color-text-muted)', lineHeight: 1.5,
            whiteSpace: 'pre-line',
          }}>
            {project.notes}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
        <button
          onClick={() => onEdit(project)}
          style={{
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: 6, padding: '5px 12px',
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(project)}
          style={{
            background: 'transparent',
            border: '1px solid rgba(251,146,60,0.3)',
            borderRadius: 6, padding: '5px 12px',
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--color-coral)',
            cursor: 'pointer',
          }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
