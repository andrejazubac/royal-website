'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 127, suffix: '', label: 'projects completed' },
  { value: 18, suffix: '+', label: 'years on site' },
  { value: 100, suffix: '%', label: 'senior-led delivery' },
]

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      stats.forEach((stat, index) => {
        const el = sectionRef.current!.querySelector(`[data-count="${index}"]`)
        if (!el) return
        const obj = { value: 0 }

        gsap.to(obj, {
          value: stat.value,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
          onUpdate() {
            el.textContent = `${Math.round(obj.value)}${stat.suffix}`
          },
        })
      })

      gsap.fromTo(
        sectionRef.current!.querySelectorAll('[data-reveal]'),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', once: true },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="px-container" style={{ paddingTop: 'clamp(60px, 7vw, 110px)', paddingBottom: 'clamp(60px, 7vw, 110px)' }}>
      <div
        style={{
          position: 'relative',
          minHeight: '520px',
          overflow: 'hidden',
          borderRadius: '44px',
          border: '1px solid var(--border)',
          background: 'var(--bg-surface)',
          boxShadow: '0 34px 130px rgba(0,0,0,0.12)',
        }}
      >
        <Image
          src="/carousel/hero-3.jpg"
          alt="Royal construction proof"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', opacity: 0.72, filter: 'contrast(1.05) saturate(0.82)' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--bg) 82%, transparent) 0%, rgba(0,0,0,0.2) 52%, color-mix(in srgb, var(--bg) 62%, transparent) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            minHeight: '520px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '48px',
            alignItems: 'end',
            padding: 'clamp(28px, 5vw, 64px)',
          }}
        >
          <div data-reveal>
            <span className="label" style={{ color: 'rgba(255,255,255,0.66)', display: 'block', marginBottom: '20px' }}>
              Proof of control
            </span>
            <h2
              style={{
                margin: 0,
                color: '#fff',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(42px, 5vw, 84px)',
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                fontWeight: 400,
                maxWidth: '720px',
              }}
            >
              Built quietly. Delivered precisely.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
              gap: '12px',
            }}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                style={{
                  minHeight: '160px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '22px',
                  borderRadius: '28px',
                  background: 'rgba(255,255,255,0.17)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(18px)',
                }}
              >
                <span
                  data-count={index}
                  style={{
                    color: '#fff',
                    fontFamily: 'var(--font-playfair)',
                    fontSize: 'clamp(46px, 5vw, 76px)',
                    lineHeight: 0.9,
                  }}
                >
                  0{stat.suffix}
                </span>
                <span className="label" style={{ color: 'rgba(255,255,255,0.7)' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
