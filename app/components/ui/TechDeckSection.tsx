'use client'

import { useEffect, useRef } from 'react'
import * as si from 'simple-icons'

// Fallback inline SVG paths for icons NOT in simple-icons
const FALLBACK: Record<string, { color: string; path: string }> = {
  microsoftazure: {
    color: '#0078D4',
    path: 'M12 2L2 19h20L12 2zm0 5.5l5.5 9.5H6.5L12 7.5z',
  },
  openai: {
    color: '#412991',
    path: 'M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07z',
  },
  weaviate: {
    color: '#5B4ED1',
    path: 'M2 4h4l4 8 4-8h4l-6 12h-4L2 4zm10 0h4l4 8 4-8h4l-6 12h-4l6-12z',
  },
  llamaindex: {
    color: '#336791',
    path: 'M3 3h8v3H9v13h2V6h5v14h2V3H3z',
  },
}

// Map slug → custom icon image (PNG in /public/icons/)
const CUSTOM_ICONS: Record<string, string> = {
  langchain: '/icons/langchain.png',
  python: '/icons/python.png',
  nextdotjs: '/icons/nextjs.png',
  nodedotjs: '/icons/nodejs.png',
  typescript: '/icons/typescript.png',
  mongodb: '/icons/mongodb.png',
  microsoftazure: '/icons/azure.png',
  fastapi: '/icons/fastapi.png',
  docker: '/icons/docker.png',
  github: '/icons/github.png',
  huggingface: '/icons/huggingface.png',
  openai: '/icons/openai.png',
  claude: '/icons/claude.png',
  notion: '/icons/notion.png',
  mcp: '/icons/mcp.png',
}

function getIcon(slug: string, fallbackColor: string) {
  if (CUSTOM_ICONS[slug]) {
    return { src: CUSTOM_ICONS[slug], type: 'img' as const }
  }
  const key = 'si' + slug.charAt(0).toUpperCase() + slug.slice(1)
  const siIcon = (si as Record<string, { path: string; hex: string }>)[key]
  if (siIcon) return { src: '', type: 'svg' as const, path: siIcon.path, color: `#${siIcon.hex}` }
  if (FALLBACK[slug]) return { src: '', type: 'svg' as const, path: FALLBACK[slug].path, color: FALLBACK[slug].color }
  return { src: '', type: 'svg' as const, path: '', color: fallbackColor }
}

const techItems = [
  { slug: 'langchain',      label: 'LangChain',      color: '#10B981' },
  { slug: 'python',         label: 'Python',          color: '#3776AB' },
  { slug: 'nextdotjs',      label: 'Next.js',         color: '#000000' },
  { slug: 'nodedotjs',      label: 'Node.js',         color: '#16A34A' },
  { slug: 'typescript',     label: 'TypeScript',      color: '#3178C6' },
  { slug: 'react',          label: 'React',            color: '#61DAFB' },
  { slug: 'mongodb',       label: 'MongoDB',          color: '#10B981' },
  { slug: 'microsoftazure', label: 'Azure AI',         color: '#0078D4' },
  { slug: 'fastapi',        label: 'FastAPI',          color: '#059669' },
  { slug: 'docker',         label: 'Docker',           color: '#0EA5E9' },
  { slug: 'git',            label: 'Git',              color: '#F97316' },
  { slug: 'huggingface',   label: 'Hugging Face',    color: '#FFD21E' },
  { slug: 'openai',        label: 'OpenAI',           color: '#412991' },
  { slug: 'claude',        label: 'Claude',           color: '#D4A017' },
  { slug: 'notion',       label: 'Notion',           color: '#000000' },
  { slug: 'mcp',         label: 'MCP',              color: '#FF6A00' },
  { slug: 'github',       label: 'GitHub',           color: '#24292F' },
]

const TOTAL = techItems.length

export function TechDeckSection() {
  const deckRef = useRef<HTMLDivElement>(null)
  const frontRef = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      if (!deckRef.current) return
      frontRef.current = (frontRef.current + 1) % TOTAL
      const cards = Array.from(deckRef.current.querySelectorAll<HTMLElement>('.td-card'))
      cards.forEach((card, i) => {
        const dist = (i - frontRef.current + TOTAL) % TOTAL
        card.style.transform = `translateX(${-dist * 55}px) translateY(${-dist * 28}px) rotate(${-dist * 5}deg) scale(${1 - dist * 0.06})`
        card.style.opacity = String(dist === 0 ? 1 : Math.max(0.2, 1 - dist * 0.15))
        card.style.zIndex = String(TOTAL - dist)
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="td-section">
      <div className="td-header">
        <span className="label">03 — Stack</span>
        <h2 className="td-title">Tools I work with.</h2>
        <p className="td-sub">Every tool in my arsenal — cycling through.</p>
      </div>

      <div className="td-deck-wrap">
        <div ref={deckRef} className="td-deck">
          {techItems.map((tech, i) => {
            const icon = getIcon(tech.slug, tech.color)
            return (
              <div key={tech.slug} className="td-card" style={{ zIndex: TOTAL - i }}>
                <div className="td-icon">
                  {icon.type === 'img' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={icon.src} alt={tech.label} width={44} height={44} style={{ display: 'block' }} />
                  ) : (
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={icon.color}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {icon.path ? <path d={icon.path} /> : <circle cx="12" cy="12" r="9" />}
                    </svg>
                  )}
                </div>
                <span className="td-label">{tech.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
