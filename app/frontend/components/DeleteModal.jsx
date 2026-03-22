import React, { useState } from 'react'

// Generic delete confirmation modal.
// onConfirm receives a `setDeleting` callback so the caller can control the loading state.
export default function DeleteModal({ resourceName, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false)

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(0,0,0,0.6)' }} />
      <div style={{
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        zIndex: 61, width: 360,
        background: 'var(--color-bg-raised)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 28,
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 10 }}>
          Are you sure?
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 24, lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--color-text-primary)' }}>{resourceName}</strong> will be permanently removed. This cannot be undone.
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => onConfirm(setDeleting)}
            disabled={deleting}
            style={{
              flex: 1, padding: '9px 0',
              background: 'var(--color-coral)', color: '#fff',
              border: 'none', borderRadius: 6,
              fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
              cursor: deleting ? 'not-allowed' : 'pointer',
              opacity: deleting ? 0.6 : 1,
            }}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
          <button
            onClick={onClose}
            style={{
              padding: '9px 20px',
              background: 'transparent',
              border: '1px solid var(--color-border)',
              borderRadius: 6,
              fontFamily: 'var(--font-body)', fontSize: 13,
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  )
}
