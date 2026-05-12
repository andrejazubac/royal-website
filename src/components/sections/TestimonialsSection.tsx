'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/components/layout/LanguageProvider'

gsap.registerPlugin(ScrollTrigger)

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const metaRef = useRef<HTMLDivElement>(null)
  const { copy } = useLanguage()
  const quote = copy.testimonial.quote

  useEffect(() => {
    if (!sectionRef.current) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const words = wordsRef.current.filter(Boolean)

    if (reduceMotion) {
      gsap.set(words, { opacity: 1, filter: 'blur(0px)', y: 0 })
      gsap.set(metaRef.current, { opacity: 1, y: 0, filter: 'blur(0px)' })
      return
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          end: 'bottom 42%',
          scrub: 0.45,
        },
      })

      timeline
        .fromTo(
          words,
          { opacity: 0.12, filter: 'blur(8px)', y: 16 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            stagger: 0.032,
            duration: 0.72,
            ease: 'none',
          }
        )
        .fromTo(
          metaRef.current,
          { opacity: 0, y: 24, filter: 'blur(8px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.24, ease: 'none' },
          '-=0.08'
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [quote])

  wordsRef.current = []

  return (
    <section
      ref={sectionRef}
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
        <span className="label">{copy.testimonial.label}</span>

        <div>
          <p
            aria-label={quote}
            style={{
              margin: 0,
              color: 'var(--text)',
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(36px, 5.1vw, 78px)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              fontStyle: 'italic',
              maxWidth: '980px',
            }}
          >
            <span aria-hidden="true">“</span>
            {quote.split(' ').map((word, index) => (
              <span
                key={`${word}-${index}`}
                ref={(node) => {
                  if (node) wordsRef.current.push(node)
                }}
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  marginRight: '0.2em',
                  willChange: 'opacity, filter, transform',
                }}
              >
                {word}
              </span>
            ))}
            <span aria-hidden="true">”</span>
          </p>

          <div
            ref={metaRef}
            style={{
              marginTop: '40px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              opacity: 0,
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
              <p style={{ margin: 0, color: 'var(--text)', fontSize: '15px', fontWeight: 700 }}>
                {copy.testimonial.client}
              </p>
              <p className="label" style={{ marginTop: '4px' }}>
                {copy.testimonial.context}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
