'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/components/layout/LanguageProvider'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ProcessSection() {
  const { copy } = useLanguage()
  const steps = copy.process.steps

  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const circlesRef = useRef<HTMLDivElement[]>([])

  // GSAP ScrollTrigger animation
  useEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current.filter(Boolean)
    const circles = circlesRef.current.filter(Boolean)

    if (!section || cards.length === 0 || circles.length === 0) return

    // Animate each step sequence with a staggered start
    steps.forEach((_, index) => {
      const card = cards[index]
      const circle = circles[index]
      if (!card || !circle) return

      // W is measured dynamically at mount time
      const W = card.offsetWidth || 280
      // Circle center is 18px from its edge. Padding is 24px.
      // Final center position relative to left is W - 24 - 18 = W - 42.
      // Centered starting position is W / 2.
      // Offset = Start - Final = (W / 2) - (W - 42) = 42 - W / 2.
      const startXOffset = 42 - W / 2
      // Starting position sits centered above the card
      const startYOffset = -55

      const stepTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      })

      const delay = index * 0.22

      // 1. Circle appears centered above card
      stepTl.fromTo(circle,
        { opacity: 0, scale: 0, x: startXOffset, y: startYOffset },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)' },
        delay
      )

      // 2. Card appears (slides up) and Circle moves to the top-right corner simultaneously
      stepTl.fromTo(card,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        delay + 0.35
      )

      stepTl.to(circle,
        { x: 0, y: 0, duration: 0.75, ease: 'power3.inOut' },
        delay + 0.35
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section) t.kill()
      })
    }
  }, [steps])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="px-container relative overflow-hidden"
      style={{
        paddingTop: 'clamp(90px, 10vw, 160px)',
        paddingBottom: 'clamp(90px, 10vw, 160px)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* Header */}
      <div className="mb-16 lg:mb-20">
        <span className="label block mb-4 tracking-[0.2em]">{copy.process.label}</span>
        <h2 className="m-0 text-[var(--text)] font-playfair font-normal leading-[1.1] tracking-[-0.02em] text-[clamp(30px,3.8vw,54px)] max-w-[850px] text-balance">
          {copy.process.title}
        </h2>
      </div>

      {/* Grid Wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 relative z-10">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="group relative flex flex-col items-stretch z-10"
          >
            {/* Absolute positioning sibling circle */}
            <div
              ref={(el) => {
                if (el) circlesRef.current[index] = el
              }}
              className="absolute w-[36px] h-[36px] rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)] flex items-center justify-center font-inter font-bold text-[11px] z-20 transition-colors duration-300 group-hover:border-[var(--accent)]"
              style={{
                top: '24px',
                right: '24px',
                opacity: 0,
              }}
            >
              {step.number}
            </div>

            {/* Step Card Content */}
            <div
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className="flex-1 p-6 md:p-7 rounded-[24px] border border-[var(--border)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:shadow-[0_16px_48px_rgba(0,0,0,0.04)]"
              style={{
                opacity: 0,
                background: 'color-mix(in srgb, var(--bg-surface) 40%, transparent)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {/* Header space matching circle layout */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '48px' }}>
                <h3 
                  className="m-0 font-playfair font-normal text-[18px] md:text-[19px] lg:text-[21px] leading-tight text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]"
                  style={{ textWrap: 'balance' }}
                >
                  {step.title}
                </h3>
                <div style={{ width: '36px', height: '36px', flexShrink: 0 }} aria-hidden="true" />
              </div>

              {/* Description */}
              <p className="m-0 text-[var(--text-muted)] text-[13px] lg:text-[13.5px] leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
