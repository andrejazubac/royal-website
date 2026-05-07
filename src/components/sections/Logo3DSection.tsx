'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Logo3DCanvas = dynamic(() => import('./_Logo3DCanvas'), {
  ssr: false,
  loading: () => <div style={{ width: '100%', height: '100%', background: 'var(--bg)' }} />,
})

export function Logo3DSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef(0)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          scrollRef.current = self.progress
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '25vh',
        background: 'var(--bg)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle corner labels */}
      <span
        className="label"
        style={{
          position: 'absolute',
          top: '48px',
          left: 'clamp(20px, 5vw, 80px)',
          zIndex: 10,
          color: 'var(--border-mid)',
          pointerEvents: 'none',
        }}
      >
        Royal Construction
      </span>
      <span
        className="label"
        style={{
          position: 'absolute',
          bottom: '48px',
          right: 'clamp(20px, 5vw, 80px)',
          zIndex: 10,
          color: 'var(--border-mid)',
          pointerEvents: 'none',
        }}
      >
        Est. 2006 — Belgrade, Serbia
      </span>

      {/* Three.js canvas fills the section */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Logo3DCanvas scrollRef={scrollRef} />
      </div>
    </div>
  )
}
