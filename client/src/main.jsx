import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

// A tab left open across a deploy asks for page chunks that no longer exist. Reload once
// to pick up the new build; the timestamp stops a reload loop if the chunk is truly broken.
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('flowsync_chunk_reload') || 0)
  if (Date.now() - last < 10000) return
  event.preventDefault()
  sessionStorage.setItem('flowsync_chunk_reload', String(Date.now()))
  window.location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
