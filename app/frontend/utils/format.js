export function formatDate(val) {
  if (!val) return '—'
  // Parse YYYY-MM-DD as local time to avoid UTC-offset off-by-one
  const [y, m, d] = String(val).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatCurrency(val, { suffix = '' } = {}) {
  if (val == null || val === '') return '—'
  return '$' + Number(val).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + suffix
}
