'use client'

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface MagneticProps {
  children: React.ReactNode
  range?: number      // Range of proximity in pixels to trigger the pull
  strength?: number   // Pull intensity (fraction from 0 to 1)
  className?: string  // Additional class name
}

export function Magnetic({ children, range = 50, strength = 0.38, className }: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' })

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY
      
      const distance = Math.hypot(distanceX, distanceY)
      const triggerDistance = range + rect.width / 2

      if (distance < triggerDistance) {
        // Calculate dynamic pull based on distance (closer = stronger pull)
        const factor = (1 - distance / triggerDistance) * strength
        xTo(distanceX * factor)
        yTo(distanceY * factor)
      } else {
        xTo(0)
        yTo(0)
      }
    }

    const handleMouseLeave = () => {
      xTo(0)
      yTo(0)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [range, strength])

  return (
    <div 
      ref={containerRef} 
      className={className} 
      style={{ 
        display: 'inline-block',
        position: 'relative'
      }}
    >
      {children}
    </div>
  )
}
