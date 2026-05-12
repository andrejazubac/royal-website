'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export function CTASection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.12 })

  return (
    <section ref={ref} className="px-container" style={{ paddingTop: 'clamp(90px,10vw,160px)', paddingBottom: 'clamp(90px,10vw,160px)' }}>
      <div
        data-reveal
        style={{
          position: 'relative',
          minHeight: 'min(680px, 82vh)',
          overflow: 'hidden',
          borderRadius: '48px',
          border: '1px solid var(--border)',
          background: 'var(--bg-surface)',
          boxShadow: '0 38px 140px rgba(0,0,0,0.14)',
        }}
      >
        <Image
          src="/carousel/hero-1.jpg"
          alt="Begin a Royal construction project"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', filter: 'contrast(1.04) saturate(0.86)' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--bg) 88%, transparent) 0%, color-mix(in srgb, var(--bg) 58%, transparent) 48%, rgba(0,0,0,0.24) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            minHeight: 'min(680px, 82vh)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 'clamp(30px, 5vw, 70px)',
            alignItems: 'end',
            padding: 'clamp(28px, 6vw, 76px)',
          }}
        >
          <div>
            <span className="label" style={{ display: 'block', marginBottom: '24px', color: 'var(--accent)' }}>
              07 - Start a project
            </span>
            <h2
              style={{
                margin: 0,
                maxWidth: '900px',
                color: 'var(--text)',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(52px, 8vw, 132px)',
                lineHeight: 0.9,
                letterSpacing: '-0.045em',
                fontWeight: 400,
              }}
            >
              Your next space deserves a controlled start.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gap: '18px',
              padding: '24px',
              borderRadius: '30px',
              background: 'rgba(255,255,255,0.18)',
              border: '1px solid rgba(255,255,255,0.22)',
              backdropFilter: 'blur(18px)',
            }}
          >
            <p style={{ margin: 0, color: 'color-mix(in srgb, var(--text) 82%, transparent)', fontSize: '17px', lineHeight: 1.7 }}>
              We take on a limited number of projects so each site receives senior attention from brief to handover.
            </p>
            <Link
              href="/contact"
              style={{
                minHeight: '58px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '999px',
                background: 'var(--accent)',
                color: 'var(--bg)',
                textDecoration: 'none',
                padding: '0 24px',
                fontFamily: 'var(--font-inter)',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Request consultation
              <span aria-hidden="true">&#8594;</span>
            </Link>
            <p className="label" style={{ color: 'color-mix(in srgb, var(--text) 72%, transparent)' }}>
              Or call +381 XX XXX XXXX
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
