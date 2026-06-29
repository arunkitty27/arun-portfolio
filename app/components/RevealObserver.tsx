'use client'

import { useEffect } from 'react'

export default function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, [data-reveal]'
    ).forEach((el) => observer.observe(el))

    // Hero heading special observer
    const heroHeading = document.querySelector('.hero-heading')
    if (heroHeading) {
      const hObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add('visible')
          })
        },
        { threshold: 0.1 }
      )
      hObserver.observe(heroHeading)
    }

    return () => observer.disconnect()
  }, [])

  return null
}
