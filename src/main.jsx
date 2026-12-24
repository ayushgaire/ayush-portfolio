import React from 'react'
import ReactDOM from 'react-dom/client'
import { LazyMotion, domAnimation } from 'motion/react'
import App from './App.jsx'
// Fonts are served from this site, not Google Fonts: no third-party request
// before first paint, and they cache with the rest of /assets.
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-sans/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './index.css'

// LazyMotion loads only the small "domAnimation" feature set (opacity,
// transform, hover/tap, scroll-linked values) instead of Motion's full
// engine, keeping the shipped JS meaningfully smaller.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  </React.StrictMode>
)
