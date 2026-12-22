import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
const html = document.documentElement

// The build pre-renders each page, English and Arabic, with the light theme (scripts/prerender.mjs).
// Light-theme visitors get React taking over the existing HTML. Dark-theme visitors get the page
// drawn fresh; until then index.css keeps the pre-built copy hidden.
if (container.hasAttribute('data-prerendered') && html.dataset.theme !== 'dark') {
  hydrateRoot(container, app)
} else {
  flushSync(() => createRoot(container).render(app))
}
container.removeAttribute('data-prerendered')
