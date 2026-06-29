'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        navRef.current.classList.toggle('scrolled', window.scrollY > 40)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav ref={navRef}>
      <Link href="/" className="nav-name">Arun</Link>
      <ul className="nav-links">
        <li><Link href="#about">About</Link></li>
        <li><Link href="#projects">Work</Link></li>
        <li><Link href="#capabilities">Skills</Link></li>
        <li><Link href="#contact">Contact</Link></li>
      </ul>
      <div className="nav-status">
        <div className="status-dot"></div>
        <span>Available for projects</span>
      </div>
    </nav>
  )
}
