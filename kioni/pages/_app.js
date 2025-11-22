import '../styles/globals.css'
import { ToastProvider } from '../context/ToastContext'
import Toast from '../components/Toast'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
  const [toasts, setToasts] = useState([])
  const router = useRouter()

  // Track page views with Google Analytics
  useEffect(() => {
    const handleRouteChange = (url) => {
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
          page_path: url,
        })
      }
    }

    router.events?.on('routeChangeComplete', handleRouteChange)
    return () => router.events?.off('routeChangeComplete', handleRouteChange)
  }, [router.events])

  return (
    <ToastProvider>
      <Component {...pageProps} />
      <Toast toasts={toasts} />
    </ToastProvider>
  )
}
