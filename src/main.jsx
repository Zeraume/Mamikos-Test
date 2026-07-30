import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LandingPage from './sections/LandingPage.jsx'
import Kos from './sections/Kos.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LandingPage />
    <Kos/>
  </StrictMode>,
)
