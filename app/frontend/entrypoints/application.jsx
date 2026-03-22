import React from 'react'
import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import '../styles/tokens.css'

function resolvePage(name) {
  const pages = import.meta.glob('../Pages/**/*.jsx', { eager: true })
  const direct = `../Pages/${name}.jsx`
  if (pages[direct]) return pages[direct]
  const suffix = `/${name}.jsx`
  const key = Object.keys(pages).find(k => k.endsWith(suffix))
  if (key) return pages[key]
  throw new Error(`Page not found: ${name} (available: ${Object.keys(pages).join(', ')})`)
}

createInertiaApp({
  resolve: name => resolvePage(name),
  setup({ el, App, props }) {
    if (!el) {
      console.error('Inertia root element missing: expected <div id="app"> from inertia_rails')
      return
    }
    createRoot(el).render(<App {...props} />)
  },
})
