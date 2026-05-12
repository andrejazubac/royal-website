'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

export function TestimonialsSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.15 })

  return (
    <section
      ref={ref}
      className="px-container"
      style={{
        paddingTop: 'clamp(84px, 9vw, 140px)',
        paddingBottom: 'clamp(84px, 9vw, 140px)',
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: 'clamp(34px, 6vw, 90px)',
          alignItems: 'start',
        }}
      >
        <span className="label" data-reveal>06 - Client Standard</span>

        <div data-reveal>
          <p
            style={{
              margin: 0,
              color: 'var(--text)',
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(42px, 6vw, 96px)',
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
              fontStyle: 'italic',
              maxWidth: '1050px',
            }}
          >
            “Royal did not simply complete the work. They protected the standard from the first meeting to the last detail.”
          </p>

          <div
            style={{
              marginTop: '44px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, var(--accent), var(--border))',
              }}
            />
            <div>
              <p style={{ margin: 0, color: 'var(--text)', fontSize: '15px', fontWeight: 700 }}>Private client</p>
              <p className="label" style={{ marginTop: '4px' }}>Residential interior / Russia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
