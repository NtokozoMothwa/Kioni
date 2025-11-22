import '../styles/globals.css'
import { ToastProvider } from '../context/ToastContext'
import Toast from '../components/Toast'
import { useState } from 'react'

export default function App({ Component, pageProps }) {
  const [toasts, setToasts] = useState([])

  return (
    <ToastProvider>
      <Component {...pageProps} />
      <Toast toasts={toasts} />
    </ToastProvider>
  )
}
