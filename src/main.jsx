import React from 'react'
import ReactDOM from 'react-dom/client'
import { LazyMotion, domAnimation } from 'motion/react'
import App from './App.jsx'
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
