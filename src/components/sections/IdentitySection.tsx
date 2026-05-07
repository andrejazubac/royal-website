'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

export function IdentitySection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.15 })

  return (
    <section ref={ref} className="px-container py-section" style={{ paddingTop: '48px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
        <div className="lg:col-span-4 lg:pt-2">
          <span className="label" data-reveal>02 — Identity</span>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <p className="display-md leading-tight" style={{ color: 'var(--text)' }} data-reveal>
            We are not a construction company.
          </p>

          <p className="body-lg max-w-2xl" data-reveal>
            Royal is a precision studio for architectural interiors and structural builds —
            serving homeowners, investors, and developers who refuse to accept the standard.
          </p>

          <p className="body-lg max-w-xl" data-reveal>
            Every project begins with one question:
            <em className="not-italic" style={{ color: 'var(--text)' }}> &ldquo;What should this space feel like in 30 years?&rdquo;</em>
          </p>

          <hr className="hr-gold max-w-xs" data-reveal />

          <div className="flex items-center gap-8 pt-2" data-reveal>
            <div>
              <p className="text-3xl font-light" style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text)' }}>18+</p>
              <p className="label mt-1">Years active</p>
            </div>
            <div className="w-px h-10" style={{ background: 'var(--border)' }} />
            <div>
              <p className="text-3xl font-light" style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text)' }}>127</p>
              <p className="label mt-1">Projects built</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
