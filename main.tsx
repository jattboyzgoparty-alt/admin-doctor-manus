import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { registerServiceWorker, requestPushNotification } from './utils/sw'

// Register service worker for PWA support
if ('serviceWorker' in navigator) {
  registerServiceWorker()
  requestPushNotification()
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
