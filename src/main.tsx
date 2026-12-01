import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/global.css'
import './styles/portfolio-sections.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Unable to find the app root element (#root).')
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
