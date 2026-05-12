'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Private brief',
    description: 'We define the space, commercial goals, budget logic, and the standard the final result must hold.',
  },
  {
    number: '02',
    title: 'Material direction',
    description: 'Finishes, proportions, lighting, joinery, and construction methods are aligned before work starts.',
  },
  {
    number: '03',
    title: 'Controlled site',
    description: 'Senior oversight, contractor coordination, procurement tracking, and weekly reporting keep the build clean.',
  },
  {
    number: '04',
    title: 'Handover',
    description: 'The project is delivered as a finished space, not a list of unresolved details.',
  },
]

export function ProcessSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.12 })

  return (
    <section ref={ref} id="process" className="px-container" style={{ paddingTop: 'clamp(90px,10vw,160px)', paddingBottom: 'clamp(90px,10vw,160px)' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 'clamp(40px, 7vw, 96px)',
          alignItems: 'start',
        }}
      >
          <div data-reveal style={{ position: 'sticky', top: '130px', alignSelf: 'start' }}>
          <span className="label" style={{ display: 'block', marginBottom: '24px' }}>04 - Process</span>
          <h2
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
            The experience is as controlled as the final space.
          </h2>
        </div>

        <div style={{ display: 'grid', gap: '18px' }}>
          {steps.map((step) => (
            <article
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
