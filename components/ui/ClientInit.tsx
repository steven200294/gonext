'use client'

import { useEffect } from 'react'

export default function ClientInit() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      const noop = () => {}
      console.log = noop
      console.debug = noop
      console.info = noop
      console.warn = noop
    }

    // AOS est chargé via <script> global dans layout.tsx (window.AOS)
    const win = window as Window & { AOS?: { init: (opts: object) => void } }
    if (win.AOS) {
      win.AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 50,
        delay: 0,
        anchorPlacement: 'top-bottom',
      })
    }
  }, [])

  return null
}
