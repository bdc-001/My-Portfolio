import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

try {
  sessionStorage.removeItem('kh-boot-retry')
} catch {
  // storage can be blocked (private mode); the retry guard is best-effort
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
