import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import './sub.css'
import { SubApp, VIEWS } from './App'
import { findPage } from './pages'

const page = findPage(window.location.pathname)
const root = document.getElementById('root')!

if (!page || !VIEWS[page.slug]) {
  window.location.replace('/services/')
} else {
  const app = (
    <StrictMode>
      <SubApp slug={page.slug} />
    </StrictMode>
  )
  // Built pages arrive pre-rendered; the dev server serves an empty shell.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
