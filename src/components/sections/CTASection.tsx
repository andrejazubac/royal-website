'use client'

import Link from 'next/link'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export function CTASection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.12 })

  return (
    <section ref={ref} className="px-container" style={{ paddingTop: 'clamp(80px,10vw,160px)', paddingBottom: 'clamp(80px,10vw,160px)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '64px' }}>

        <div className="lg:grid" style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '80px', alignItems: 'end' }}>

          {/* Left — big headline */}
          <div>
            <span className="label" data-reveal style={{ display: 'block', marginBottom: '24px' }}>07 — Start a project</span>
            <h2 className="display-xl" data-reveal>
              Your next space
              <br />
              <span style={{ color: '#C9A96E' }}>starts with</span>
              <br />
              one call.
            </h2>
          </div>

          {/* Right — copy + CTA */}
          <div data-reveal style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <p style={{ color: '#F0EBE0', fontSize: '18px', lineHeight: '1.7' }}>
              We take on a limited number of projects per year to ensure every
              client receives our full attention.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Link
                href="/contact"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  background: '#C9A96E',
                  color: '#0E0D0B',
                  padding: '24px 32px',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-inter)',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#F0EBE0')}
                onMouseLeave={e => (e.currentTarget.style.background = '#C9A96E')}
              >
                <span>Request a consultation</span>
                <span style={{ fontSize: '22px' }} aria-hidden="true">&#8594;</span>
              </Link>

              <p style={{ color: '#F0EBE0', fontSize: '15px', letterSpacing: '0.02em', paddingLeft: '4px' }}>
                Or call us:{' '}
                <span style={{ color: '#C9A96E', fontWeight: 500 }}>+381 XX XXX XXXX</span>
                {/* [REPLACE] with actual phone */}
              </p>
            </div>
          </div>
        </div>

      </div>

      <hr className="hr-gold" style={{ marginTop: '80px' }} />
    </section>
  )
}
