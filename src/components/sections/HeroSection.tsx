'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from 'gsap'

export function HeroSection() {
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const line3Ref = useRef<HTMLSpanElement>(null)
  const subRef   = useRef<HTMLParagraphElement>(null)
  const ctaRef   = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const lines = [line1Ref.current, line2Ref.current, line3Ref.current]

    const tl = gsap.timeline({ delay: 0.2 })

    tl.fromTo(labelRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
    .fromTo(lines,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo([subRef.current, ctaRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
      '-=0.5'
    )
  }, [])

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '64px', overflow: 'hidden' }}>
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
          alt="Royal Construction — luxury architecture"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0E0D0B 0%, rgba(14,13,11,0.55) 50%, rgba(14,13,11,0.10) 100%)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, paddingLeft: 'clamp(20px, 5vw, 80px)', paddingRight: 'clamp(20px, 5vw, 80px)' }}>
        <span ref={labelRef} className="label" style={{ opacity: 0, display: 'block', marginBottom: '24px' }}>
          Est. 2006 — Belgrade, Serbia
        </span>

        <h1
          className="display-xl"
          style={{ marginBottom: '32px', maxWidth: '900px' }}
          aria-label="Spaces Built to Last Generations."
        >
          <span ref={line1Ref} style={{ display: 'block', opacity: 0 }}>Spaces Built</span>
          <span ref={line2Ref} style={{ display: 'block', opacity: 0 }}>to Last</span>
          <span ref={line3Ref} style={{ display: 'block', opacity: 0 }}>Generations.</span>
        </h1>

        <p ref={subRef} className="body-lg" style={{ opacity: 0, maxWidth: '440px', marginBottom: '40px' }}>
          Royal constructs premium residential and commercial properties
          for clients who measure quality in decades, not years.
        </p>

        <div ref={ctaRef} style={{ opacity: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: '#C9A96E',
              color: '#0E0D0B',
              padding: '18px 32px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontFamily: 'var(--font-inter)',
              transition: 'background 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A68A56')}
            onMouseLeave={e => (e.currentTarget.style.background = '#C9A96E')}
          >
            Start a project
            <span aria-hidden="true">&#8594;</span>
          </Link>
          <Link
            href="/projects"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#C5C0BA',
              textDecoration: 'none',
              fontFamily: 'var(--font-inter)',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#C9A96E')}
            onMouseLeave={e => (e.currentTarget.style.color = '#C5C0BA')}
          >
            View work
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '32px', right: '32px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <span className="label" style={{ color: '#6B6560', writingMode: 'vertical-rl' }}>Scroll</span>
        <div style={{ width: '1px', height: '64px', background: 'linear-gradient(to bottom, #2A2520, transparent)' }} />
      </div>
    </section>
  )
}
