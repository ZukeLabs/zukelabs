import React, { useState } from 'react'

export default function TagInput({ value = [], onChange, placeholder = 'Type and press Enter…' }) {
  const [input, setInput] = useState('')

  const add = () => {
    const tag = input.trim()
    if (tag && !value.includes(tag)) onChange([...value, tag])
    setInput('')
  }

  const remove = (tag) => onChange(value.filter(t => t !== tag))

  return (
    <div style={{
      border: '1px solid var(--color-border)',
      borderRadius: 6,
      padding: '6px 10px',
      background: 'var(--color-bg-base)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      minHeight: 38,
    }}>
      {value.map(tag => (
        <span key={tag} style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          background: 'rgba(163,230,53,0.12)',
          color: 'var(--color-acid)',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          padding: '2px 8px',
          borderRadius: 4,
        }}>
          {tag}
          <button
            type="button"
            onClick={() => remove(tag)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 0, lineHeight: 1, fontSize: 12 }}
          >×</button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add() } }}
        onBlur={add}
        placeholder={value.length === 0 ? placeholder : ''}
        style={{
          border: 'none', outline: 'none', background: 'transparent',
          fontFamily: 'var(--font-mono)', fontSize: 12,
          color: 'var(--color-text-primary)', minWidth: 120, flex: 1,
        }}
      />
    </div>
  )
}
