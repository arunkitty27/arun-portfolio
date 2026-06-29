'use client'

import { useEffect, useRef } from 'react'
import * as si from 'simple-icons'

const techItems = [
  { slug: 'langchain',        label: 'LangChain',      fallback: '#10B981' },
  { slug: 'python',           label: 'Python',          fallback: '#3776AB' },
  { slug: 'nextdotjs',        label: 'Next.js',         fallback: '#000000' },
  { slug: 'nodedotjs',        label: 'Node.js',         fallback: '#16A34A' },
  { slug: 'typescript',       label: 'TypeScript',      fallback: '#3178C6' },
  { slug: 'react',            label: 'React',            fallback: '#61DAFB' },
  { slug: 'mongodb',          label: 'MongoDB',          fallback: '#10B981' },
  { slug: 'microsoftazure',   label: 'Azure AI',         fallback: '#0078D4' },
  { slug: 'fastapi',          label: 'FastAPI',          fallback: '#059669' },
  { slug: 'docker',           label: 'Docker',           fallback: '#0EA5E9' },
  { slug: 'git',              label: 'Git',              fallback: '#F97316' },
  { slug: 'huggingface',      label: 'Hugging Face',    fallback: '#FFD21E' },
  { slug: 'openai',           label: 'OpenAI',           fallback: '#412991' },
  { slug: 'weaviate',         label: 'Weaviate',         fallback: '#5B4ED1' },
  { slug: 'llamaindex',       label: 'LlamaIndex',       fallback: '#336791' },
  { slug: 'github',           label: 'GitHub',           fallback: '#24292F' },
]

function getSI(slug: string, fallback: string) {
  const key = 'si' + slug.charAt(0).toUpperCase() + slug.slice(1)
  const icon = (si as Record<string, { path: string; hex: string }>)[key]
  if (icon) return { path: icon.path, color: `#${icon.hex}` }
  return { path: '', color: fallback }
}

export function TechDeck() {
  const deckRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)

  useEffect(() => {
    let rafId: number
    let lastTime = 0
    const interval = 1200 // ms per card

    function animate(ts: number) {
      if (!lastTime) lastTime = ts
      const delta = ts - lastTime

      if (delta >= interval) {
        lastTime = ts
        indexRef.current = (indexRef.current + 1) % techItems.length

        if (deckRef.current) {
          const cards = deckRef.current.querySelectorAll<HTMLElement>('.deck-card')
          cards.forEach((card, i) => {
            const offset = (i - indexRef.current + techItems.length) % techItems.length
            // Spread: top card = 0, older cards = negative translate + rotate
            const spread = offset
            const tx = -spread * 60
            const ty = -spread * 20
            const rot = -spread * 6
            const sc = 1 - spread * 0.05
            const op = spread === 0 ? 1 : Math.max(0.15, 1 - spread * 0.2)
            const zIdx = techItems.length - offset
            card.style.transform = `translateX(${tx}px) translateY(${ty}px) rotate(${rot}deg) scale(${sc})`
            card.style.opacity = String(op)
            card.style.zIndex = String(zIdx)
          })
        }
      }

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div className="deck-container">
      <div ref={deckRef} className="deck">
        {[...techItems].reverse().map((tech, i) => {
          const { path, color } = getSI(tech.slug, tech.fallback)
          return (
            <div
              key={tech.slug}
              className="deck-card"
              style={{ zIndex: i + 1 }}
            >
              <div className="deck-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={color}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {path ? (
                    <path d={path} />
                  ) : (
                    <circle cx="12" cy="12" r="9" />
                  )}
                </svg>
              </div>
              <span className="deck-label">{tech.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
