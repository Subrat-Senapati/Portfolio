import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Set theme before the first paint to avoid flicker.
try {
  const storedTheme = window.localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
  const theme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
} catch {
  // If localStorage is unavailable, keep the default dark theme.
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
