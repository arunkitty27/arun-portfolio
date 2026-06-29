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

const RX = 380 // horizontal radius
const RY = 160 // vertical radius
const TOTAL = techItems.length

export function TechSphere() {
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId: number
    let startTime = 0

    function animate(ts: number) {
      if (!startTime) startTime = ts
      const elapsed = (ts - startTime) / 1000
      const angle = elapsed * 0.18 // rad/s — slow rotation

      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${angle}rad)`

        const orbs = ringRef.current.querySelectorAll<HTMLElement>('.ts-orb')
        orbs.forEach((orb, i) => {
          const theta = (i / TOTAL) * Math.PI * 2
          // position relative to ring center — no translate on parent
          const x = Math.cos(theta) * RX
          const y = Math.sin(theta) * RY
          // depth for opacity/scale
          const depth = Math.cos(theta)
          orb.style.left = `calc(50% + ${x}px)`
          orb.style.top = `calc(50% + ${y}px)`
          orb.style.opacity = String(0.25 + depth * 0.55)
          orb.style.transform = `translate(-50%, -50%) scale(${0.75 + depth * 0.25})`
        })
      }

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div className="ts-container">
      <div ref={ringRef} className="ts-ring">
        {techItems.map((tech, i) => {
          const { path, color } = getSI(tech.slug, tech.fallback)
          return (
            <div key={tech.slug} className="ts-orb">
              <div className="ts-icon" title={tech.label}>
                <svg
                  width="20"
                  height="20"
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
            </div>
          )
        })}
      </div>
    </div>
  )
}
