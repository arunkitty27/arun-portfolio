'use client'

import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function update() {
      if (!barRef.current) return
      const scrolled =
        window.scrollY /
        (document.body.scrollHeight - window.innerHeight) *
        100
      barRef.current.style.width = scrolled + '%'
    }

    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <div ref={barRef} className="progress-bar" />
}
