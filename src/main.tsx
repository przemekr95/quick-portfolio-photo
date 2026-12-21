import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/bodoni-moda/wght.css'
import '@fontsource-variable/inter/wght.css'
import '@/styles/global.scss'
import App from './App'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Po buildzie HTML jest już gotowy; w trybie deweloperskim root jest pusty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
