'use client'

import { useEffect, useRef } from 'react'

interface Drop {
  x: number
  y: number
  char: string
  speed: number
  opacity: number
  fadeSpeed: number
  life: number
}

export default function CursorBinary() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dropsRef = useRef<Drop[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    function resize() {
      if (!canvas || !ctx) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    function onMouse(e: MouseEvent) {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouse, { passive: true })

    const chars = ['0', '1']

    function spawnDrop(x: number, y: number) {
      const count = Math.floor(Math.random() * 8) + 5
      for (let i = 0; i < count; i++) {
        dropsRef.current.push({
          x: x + (Math.random() - 0.5) * 60,
          y: y + (Math.random() - 0.5) * 60,
          char: chars[Math.floor(Math.random() * chars.length)],
          speed: Math.random() * 0.8 + 0.3,
          opacity: Math.random() * 0.5 + 0.25,
          fadeSpeed: Math.random() * 0.015 + 0.008,
          life: 1,
        })
      }
    }

    let lastSpawn = 0

    function animate(now: number) {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ctx.font = '14px JetBrains Mono, monospace'
      ctx.textAlign = 'center'

      // Spawn new drops near cursor
      if (now - lastSpawn > 40) {
        if (mouseRef.current.x > 0) {
          spawnDrop(mouseRef.current.x, mouseRef.current.y)
        }
        lastSpawn = now
      }

      // Update and draw drops
      dropsRef.current = dropsRef.current.filter((d) => {
        d.y -= d.speed
        d.life -= d.fadeSpeed
        d.opacity = d.life * 0.5

        if (d.life <= 0) return false

        ctx.fillStyle = `rgba(200, 64, 47, ${Math.max(0, d.opacity)})`
        ctx.fillText(d.char, d.x, d.y)

        return true
      })

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
