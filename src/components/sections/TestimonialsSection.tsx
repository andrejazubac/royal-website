'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

export function TestimonialsSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.15 })

  return (
    <section
      ref={ref}
      className="px-container py-section"
      style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <span className="label" data-reveal>06 — Testimonial</span>
        </div>

        <div className="lg:col-span-9 space-y-10">
          <p
            className="display-lg"
            style={{ color: 'var(--text)', fontStyle: 'italic' }}
            data-reveal
          >
            &ldquo;Royal didn&apos;t deliver a building.
            <br />They delivered a standard.&rdquo;
          </p>

          <div className="flex items-center gap-6" data-reveal>
            <div className="w-12 h-12 rounded-full overflow-hidden" style={{ background: 'var(--border)' }} />
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>Milos Djordjevic</p>
              <p className="label mt-0.5">Private Investor — Belgrade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
