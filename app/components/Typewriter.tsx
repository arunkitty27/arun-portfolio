'use client'

import { useEffect, useRef } from 'react'

const phrases = [
  'Building agents that parse...',
  'Orchestrating multi-agent flows...',
  'Extracting structure from chaos...',
  'Reasoning with RAG pipelines...',
  'Shipping legal AI systems...',
]

export default function Typewriter() {
  const elRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let phraseIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timer: ReturnType<typeof setTimeout>

    function type() {
      const current = phrases[phraseIndex]
      if (!elRef.current) return

      if (!isDeleting) {
        charIndex++
        elRef.current.textContent = current.substring(0, charIndex)
        if (charIndex > current.length) {
          isDeleting = true
          timer = setTimeout(type, 2000)
          return
        }
      } else {
        charIndex--
        elRef.current.textContent = current.substring(0, charIndex)
        if (charIndex < 0) {
          isDeleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
        }
      }

      timer = setTimeout(type, isDeleting ? 30 : 70)
    }

    timer = setTimeout(type, 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="hero-typewriter">
      <span ref={elRef}></span>
      <span className="typewriter-cursor"></span>
    </div>
  )
}
