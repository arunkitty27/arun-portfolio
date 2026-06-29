'use client'

import { useRef, useEffect, useState } from 'react'

interface AnimatedGradientProps {
  colors: string[]
  speed?: number
  blur?: 'light' | 'medium' | 'heavy'
}

export function AnimatedGradient({ colors, speed = 0.05, blur = 'medium' }: AnimatedGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let animationId: number
    let lastTime = 0

    function animate(time: number) {
      if (lastTime === 0) lastTime = time
      const delta = time - lastTime
      lastTime = time

      setOffset((prev) => ({
        x: prev.x + delta * speed * 0.05,
        y: prev.y + delta * speed * 0.03,
      }))

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [speed])

  const blurMap = {
    light: '80px',
    medium: '120px',
    heavy: '200px',
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        borderRadius: 'inherit',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          top: 'auto',
          left: 'auto',
          right: 'auto',
          bottom: 'auto',
          transform: `translate(${(offset.x % 100)}%, ${(offset.y % 100)}%)`,
          background: `radial-gradient(ellipse at 30% 30%, ${colors[0]} 0%, ${colors[1] || colors[0]} 40%, ${colors[2] || colors[1] || colors[0]} 100%)`,
          filter: `blur(${blurMap[blur]})`,
          opacity: 0.15,
          transition: 'background 0.5s ease',
        }}
      />
    </div>
  )
}
