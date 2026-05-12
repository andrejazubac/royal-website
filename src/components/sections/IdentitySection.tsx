'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const manifesto =
  'We build spaces that feel considered before they feel expensive, shaping construction and interiors through material, light, proportion, and controlled delivery.'

const proof = [
  ['01', 'Architecture-led construction'],
  ['02', 'Interior decisions made with structure in mind'],
  ['03', 'Controlled delivery from brief to handover'],
]

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const proofRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const words = wordsRef.current.filter(Boolean)

    if (reduceMotion) {
      gsap.set(words, { opacity: 1, filter: 'blur(0px)', y: 0 })
      gsap.set(proofRef.current, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
        },
      })

      timeline
        .fromTo(
          words,
          {
            opacity: 0.1,
            filter: 'blur(10px)',
            y: 22,
          },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            stagger: 0.052,
            duration: 1.35,
            ease: 'none',
          }
        )
        .fromTo(
          proofRef.current,
          { opacity: 0, y: 34, filter: 'blur(8px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.38,
            ease: 'none',
          },
          '-=0.08'
        )
        .to({}, { duration: 0.65 })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  wordsRef.current = []

  return (
    <section
      ref={sectionRef}
      aria-label="Royal brand positioning"
      style={{
        position: 'relative',
        minHeight: '285vh',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          minHeight: '100svh',
          display: 'grid',
          placeItems: 'center',
          padding: 'clamp(110px, 13vh, 150px) clamp(20px, 5vw, 80px) clamp(72px, 9vh, 120px)',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '10% 12%',
            background:
              'radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 46%)',
            filter: 'blur(50px)',
            opacity: 0.9,
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 'min(1120px, 94vw)',
            textAlign: 'center',
          }}
        >
          <span className="label" style={{ display: 'block', marginBottom: '28px' }}>
            02 - Identity
          </span>

          <h2
            aria-label={manifesto}
            style={{
              margin: 0,
              color: 'var(--text)',
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(38px, 5.1vw, 88px)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.055em',
              textWrap: 'balance',
            }}
          >
            {manifesto.split(' ').map((word, index) => (
              <span
                key={`${word}-${index}`}
                ref={(node) => {
                  if (node) wordsRef.current.push(node)
                }}
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  marginRight: '0.22em',
                  color: 'var(--text)',
                  willChange: 'opacity, filter, transform',
                }}
              >
                {word}
              </span>
            ))}
          </h2>

          <div
            ref={proofRef}
            style={{
              margin: 'clamp(42px, 6vw, 70px) auto 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
              gap: '12px',
              maxWidth: '920px',
              opacity: 0,
            }}
          >
            {proof.map(([number, text]) => (
              <div
                key={number}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '42px 1fr',
                  gap: '14px',
                  alignItems: 'center',
                  padding: '16px 18px',
                  borderRadius: '999px',
                  background: 'color-mix(in srgb, var(--bg-surface) 78%, transparent)',
                  border: '1px solid var(--border)',
                  boxShadow: '0 16px 54px rgba(0,0,0,0.08)',
                  textAlign: 'left',
                }}
              >
                <span className="label">{number}</span>
                <span style={{ color: 'var(--text)', fontSize: '14px', fontWeight: 650 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
