'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { ProcessStep } from '@/types'

const steps: ProcessStep[] = [
  { number: '01', title: 'Consultation',        description: 'We study your site, your needs, and your vision before a single line is drawn.' },
  { number: '02', title: 'Architectural Brief', description: 'Our team produces a precision build document — materials, timeline, structural plan.' },
  { number: '03', title: 'Construction',        description: 'On-site management by senior project leads. Weekly client reporting. Zero surprises.' },
  { number: '04', title: 'Delivery',            description: 'We hand over a finished space — not a construction site that needs finishing.' },
]

export function ProcessSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.12 })

  return (
    <section ref={ref} id="process" className="px-container py-section">
      <span className="label mb-16 block" data-reveal>04 — Process</span>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
        {steps.map((step) => (
          <div
            key={step.number}
            className="pl-8 pr-6 py-8 space-y-4"
            style={{ borderLeft: '1px solid var(--border)' }}
            data-reveal
          >
            <span className="label">{step.number}</span>
            <h3 className="display-md mt-4" style={{ color: 'var(--text)' }}>{step.title}</h3>
            <p className="text-base leading-relaxed mt-3" style={{ color: 'var(--text-muted)' }}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
