export const STATUS_COLORS = {
  ongoing:   { bg: 'rgba(163,230,53,0.12)',  text: 'var(--color-acid)',        label: 'Ongoing' },
  completed: { bg: 'rgba(148,163,184,0.12)', text: 'var(--color-text-muted)', label: 'Completed' },
}

export const TYPE_COLORS = {
  inhouse:     { bg: 'rgba(99,102,241,0.12)', text: 'var(--color-purple)', label: 'Inhouse' },
  consultancy: { bg: 'rgba(251,146,60,0.12)', text: 'var(--color-coral)',  label: 'Consultancy' },
}

export const FILTERS = ['All', 'Ongoing', 'Completed', 'Inhouse', 'Consultancy']

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function addMonthsToIsoDate(iso, monthsToAdd) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setMonth(date.getMonth() + monthsToAdd)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export const EMPTY_FORM = {
  name: '', project_type: 'inhouse', status: 'ongoing',
  backend_host: '', frontend_host: '', tech_stack: [],
  monthly_cost: '', started_at: todayIso(), finished_at: addMonthsToIsoDate(todayIso(), 1),
  secrets_location: '', github_url: '', notes: '',
}

export const inputStyle = {
  width: '100%',
  padding: '8px 10px',
  border: '1px solid var(--color-border)',
  borderRadius: 6,
  background: 'var(--color-bg-base)',
  color: 'var(--color-text-primary)',
  fontFamily: 'var(--font-body)',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
}

export const selectStyle = { ...inputStyle, cursor: 'pointer' }
