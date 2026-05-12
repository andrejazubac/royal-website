'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useLanguage } from '@/components/layout/LanguageProvider'

export function ProcessSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.12 })
  const { copy } = useLanguage()
  const steps = copy.process.steps

  return (
    <section ref={ref} id="process" className="px-container" style={{ paddingTop: 'clamp(90px,10vw,160px)', paddingBottom: 'clamp(90px,10vw,160px)' }}>
      <div
        className="process-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 'clamp(40px, 7vw, 96px)',
          alignItems: 'start',
        }}
      >
          <div className="process-heading" data-reveal style={{ position: 'relative', top: 'auto', alignSelf: 'start' }}>
          <span className="label" style={{ display: 'block', marginBottom: '24px' }}>{copy.process.label}</span>
          <h2
            className="process-title"
            style={{
              margin: 0,
              color: 'var(--text)',
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(42px, 5.4vw, 86px)',
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
              fontWeight: 400,
              maxWidth: '610px',
            }}
          >
            {copy.process.title}
          </h2>
        </div>

        <div style={{ display: 'grid', gap: '18px' }}>
          {steps.map((step) => (
            <article
              className="process-card"
              key={step.number}
              data-reveal
              style={{
                display: 'grid',
                gridTemplateColumns: '72px 1fr',
                gap: '24px',
                padding: 'clamp(22px, 3vw, 34px)',
                borderRadius: '34px',
                background: 'color-mix(in srgb, var(--bg-surface) 82%, transparent)',
                border: '1px solid var(--border)',
                boxShadow: '0 18px 70px rgba(0,0,0,0.08)',
              }}
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '999px',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--accent)',
                  border: '1px solid var(--border)',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                {step.number}
              </span>

              <div>
                <h3
                  style={{
                    margin: 0,
                    color: 'var(--text)',
                    fontFamily: 'var(--font-playfair)',
                    fontSize: 'clamp(28px, 3vw, 46px)',
                    lineHeight: 1,
                    fontWeight: 400,
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ marginTop: '14px', color: 'var(--text-muted)', fontSize: '16px', lineHeight: 1.72 }}>
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
