import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/fuentes.css'
import '@/index.css'
import { aplicarLectura } from '@/lib/lectura'

aplicarLectura()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)

if ("serviceWorker" in navigator && import.meta.env.PROD) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}))
