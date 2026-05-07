'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

export function TestimonialsSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.15 })

  return (
    <section
      ref={ref}
      className="px-container py-section bg-[#161410] border-y border-[#2A2520]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <span className="label" data-reveal>06 — Testimonial</span>
        </div>

        <div className="lg:col-span-9 space-y-10">
          <p
            className="display-lg text-[#F0EBE0]"
            data-reveal
            style={{ fontStyle: 'italic' }}
          >
            &ldquo;Royal didn&apos;t deliver a building.
            <br />They delivered a standard.&rdquo;
          </p>

          <div className="flex items-center gap-6" data-reveal>
            {/* [REPLACE] with actual client photo */}
            <div className="w-12 h-12 rounded-full bg-[#2A2520] overflow-hidden" />
            <div>
              <p className="text-[#F0EBE0] text-sm font-medium">Milos Djordjevic</p>
              <p className="label mt-0.5">Private Investor — Belgrade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
