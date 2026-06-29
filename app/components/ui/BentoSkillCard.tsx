'use client'

import { useState, useEffect } from 'react'
import { AnimatedGradient } from './AnimatedGradient'

interface BentoSkillCardProps {
  title: string
  value: string
  subtitle: string
  colors: string[]
  fillPercent: number
  wide?: boolean
  full?: boolean
  highlight?: boolean
}

export function BentoSkillCard({
  title,
  value,
  subtitle,
  colors,
  fillPercent,
  wide = false,
  full = false,
  highlight = false,
}: BentoSkillCardProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const delay = Math.random() * 600 // random 0–600ms
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className={`bento-card ${wide ? 'bento-wide' : ''} ${full ? 'bento-full' : ''}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
      }}
    >
      <AnimatedGradient colors={colors} speed={0.05} blur="medium" />
      <div className="bento-content">
        <div className="bento-title">{title}</div>
        {highlight ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
            <div>
              <div
                className="bento-value"
                style={{
                  fontSize: '64px',
                  background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {value}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div className="bento-skill-bar">
                <div
                  className="bento-skill-fill"
                  style={{
                    width: `${fillPercent}%`,
                    background: `linear-gradient(90deg, ${colors[0]}, ${colors[1]}, ${colors[2] || colors[1]})`,
                  }}
                />
              </div>
              <p className="bento-subtitle" style={{ marginTop: '12px' }}>{subtitle}</p>
            </div>
          </div>
        ) : (
          <>
            <div className="bento-value">{value}</div>
            <div className="bento-skill-bar">
              <div
                className="bento-skill-fill"
                style={{
                  width: `${fillPercent}%`,
                  background: `linear-gradient(90deg, ${colors[0]}, ${colors[1]})`,
                }}
              />
            </div>
            <p className="bento-subtitle">{subtitle}</p>
          </>
        )}
      </div>
    </div>
  )
}
