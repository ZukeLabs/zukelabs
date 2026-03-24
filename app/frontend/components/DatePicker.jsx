import React, { useState, useEffect, useRef } from 'react'
import { formatDate } from '../utils/format'

const DAYS    = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS  = ['January', 'February', 'March', 'April', 'May', 'June',
                 'July', 'August', 'September', 'October', 'November', 'December']

const THIS_YEAR = new Date().getFullYear()
const YEAR_RANGE = Array.from({ length: 10 }, (_, i) => THIS_YEAR - i)
const MIN_YEAR = THIS_YEAR - 9
const MAX_YEAR = THIS_YEAR

// Parse YYYY-MM-DD → local Date (avoids UTC off-by-one)
function parseIso(iso) {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Local Date → YYYY-MM-DD
function toIso(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export default function DatePicker({ value, onChange, placeholder = 'Select date' }) {
  const selected  = parseIso(value)
  const [open, setOpen]     = useState(false)
  const [cursor, setCursor] = useState(() => {
    const base = selected || new Date()
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const containerRef = useRef()

  // Sync cursor to value when it changes externally
  useEffect(() => {
    if (selected) setCursor(new Date(selected.getFullYear(), selected.getMonth(), 1))
  }, [value])

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const atMin = cursor.getFullYear() === MIN_YEAR && cursor.getMonth() === 0
  const atMax = cursor.getFullYear() === MAX_YEAR && cursor.getMonth() === 11

  const prevMonth = () => { if (!atMin) setCursor(c => new Date(c.getFullYear(), c.getMonth() - 1, 1)) }
  const nextMonth = () => { if (!atMax) setCursor(c => new Date(c.getFullYear(), c.getMonth() + 1, 1)) }

  const selectDay = (day) => {
    onChange(toIso(new Date(cursor.getFullYear(), cursor.getMonth(), day)))
    setOpen(false)
  }

  const clear = (e) => { e.stopPropagation(); onChange('') }

  // Build the cell array: leading blanks + day numbers
  const firstWeekday  = new Date(cursor.getFullYear(), cursor.getMonth(), 1).getDay()
  const daysInMonth   = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const today = new Date()
  const isToday    = (d) => today.getFullYear() === cursor.getFullYear() && today.getMonth() === cursor.getMonth() && today.getDate() === d
  const isSelected = (d) => selected && selected.getFullYear() === cursor.getFullYear() && selected.getMonth() === cursor.getMonth() && selected.getDate() === d

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          padding: '8px 10px',
          border: `1px solid ${open ? 'var(--color-acid)' : 'var(--color-border)'}`,
          borderRadius: 6,
          background: 'var(--color-bg-base)',
          color: value ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          transition: 'border-color 0.15s',
        }}
      >
        <span>{value ? formatDate(value) : placeholder}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {value && (
            <span
              onClick={clear}
              style={{ color: 'var(--color-text-muted)', fontSize: 15, lineHeight: 1, padding: '0 2px' }}
            >
              ×
            </span>
          )}
          <span style={{ color: 'var(--color-text-muted)', fontSize: 11 }}>▾</span>
        </span>
      </button>

      {/* Calendar popup */}
      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          zIndex: 200,
          background: 'var(--color-bg-raised)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: 16,
          boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
          width: 256,
          userSelect: 'none',
        }}>

          {/* Month navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <button type="button" onClick={prevMonth} disabled={atMin} style={{ ...navBtn, ...(atMin ? navBtnDisabled : {}) }}>‹</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {MONTHS[cursor.getMonth()]}
              </span>
              <select
                value={cursor.getFullYear()}
                onChange={e => setCursor(new Date(Number(e.target.value), cursor.getMonth(), 1))}
                style={{
                  background: 'var(--color-bg-base)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 4,
                  color: 'var(--color-text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '2px 4px',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {YEAR_RANGE.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <button type="button" onClick={nextMonth} disabled={atMax} style={{ ...navBtn, ...(atMax ? navBtnDisabled : {}) }}>›</button>
          </div>

          {/* Weekday headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 6 }}>
            {DAYS.map(d => (
              <div key={d} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-muted)', textAlign: 'center', paddingBottom: 4 }}>
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
            {cells.map((day, i) => {
              if (!day) return <div key={`_${i}`} />
              const sel = isSelected(day)
              const tod = isToday(day)
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => selectDay(day)}
                  style={{
                    padding: '6px 0',
                    borderRadius: 5,
                    border: tod && !sel ? '1px solid var(--color-acid)' : '1px solid transparent',
                    background: sel ? 'var(--color-acid)' : 'transparent',
                    color: sel ? '#000' : tod ? 'var(--color-acid)' : 'var(--color-text-primary)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    fontWeight: sel || tod ? 700 : 400,
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  {day}
                </button>
              )
            })}
          </div>

        </div>
      )}
    </div>
  )
}

const navBtn = {
  background: 'transparent',
  border: '1px solid var(--color-border)',
  borderRadius: 5,
  width: 28,
  height: 28,
  cursor: 'pointer',
  color: 'var(--color-text-secondary)',
  fontSize: 16,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const navBtnDisabled = {
  opacity: 0.25,
  cursor: 'not-allowed',
}
