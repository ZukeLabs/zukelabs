import React, { useState, useEffect } from 'react'
import { router } from '@inertiajs/react'
import SlideOver from '../SlideOver'
import FormField from '../FormField'
import TagInput from '../TagInput'
import DatePicker from '../DatePicker'
import { EMPTY_FORM, inputStyle, selectStyle } from './constants'

export default function ProjectDrawer({ open, project, onClose }) {
  const editing = !!project
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setForm(project ? {
        ...project,
        monthly_cost: project.monthly_cost ?? '',
        started_at: project.started_at ?? '',
        finished_at: project.finished_at ?? '',
        tech_stack: project.tech_stack ?? [],
      } : EMPTY_FORM)
    }
  }, [open, project?.id])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    const data = { project: { ...form } }
    const opts = { onFinish: () => setSubmitting(false), onSuccess: () => onClose() }
    if (editing) {
      router.patch(`/zuken/projects/${project.id}`, data, opts)
    } else {
      router.post('/zuken/projects', data, opts)
    }
  }

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={editing ? form.name || 'Untitled' : 'Create project'}
      subtitle={editing ? 'Edit Project' : 'New Project'}
    >
      <form onSubmit={handleSubmit} style={{ padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 16px' }}>

          <FormField label="Project name">
            <input style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} required placeholder="My Project" />
          </FormField>

          <FormField label="Type" half>
            <select style={selectStyle} value={form.project_type} onChange={e => set('project_type', e.target.value)}>
              <option value="inhouse">Inhouse</option>
              <option value="consultancy">Consultancy</option>
            </select>
          </FormField>

          <FormField label="Status" half>
            <select style={selectStyle} value={form.status} onChange={e => set('status', e.target.value)}>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </FormField>

          <FormField label="Backend host" half>
            <input style={inputStyle} value={form.backend_host} onChange={e => set('backend_host', e.target.value)} placeholder="Fly.io, AWS EC2…" />
          </FormField>

          <FormField label="Frontend host" half>
            <input style={inputStyle} value={form.frontend_host} onChange={e => set('frontend_host', e.target.value)} placeholder="Vercel, Netlify…" />
          </FormField>

          <FormField label="Monthly cost ($)" half>
            <input style={inputStyle} type="number" min="0" step="0.01" value={form.monthly_cost} onChange={e => set('monthly_cost', e.target.value)} placeholder="0.00" />
          </FormField>

          <FormField label="Started" half>
            <DatePicker value={form.started_at} onChange={val => set('started_at', val)} placeholder="Start date" />
          </FormField>

          <FormField label="Finished" half>
            <DatePicker value={form.finished_at} onChange={val => set('finished_at', val)} placeholder="End date" />
          </FormField>

          <FormField label="Tech stack">
            <TagInput value={form.tech_stack} onChange={val => set('tech_stack', val)} />
          </FormField>

          <FormField label="Secrets location">
            <input style={inputStyle} value={form.secrets_location} onChange={e => set('secrets_location', e.target.value)} placeholder="1Password vault: ZukeLabs…" />
          </FormField>

          <FormField label="GitHub / repo URL">
            <input style={inputStyle} value={form.github_url} onChange={e => set('github_url', e.target.value)} placeholder="https://github.com/zukelabs/…" />
          </FormField>

          <FormField label="Notes">
            <textarea
              style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Anything else worth knowing…"
            />
          </FormField>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button
            type="submit"
            disabled={submitting}
            style={{
              flex: 1, padding: '10px 0',
              background: 'var(--color-acid)', color: '#000',
              border: 'none', borderRadius: 6,
              fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.6 : 1,
            }}
          >
            {submitting ? 'Saving…' : editing ? 'Save changes' : 'Create project'}
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '10px 20px',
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
      </form>
    </SlideOver>
  )
}
