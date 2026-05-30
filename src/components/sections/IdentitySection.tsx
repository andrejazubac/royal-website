'use client'

import { useEffect, useRef } from 'react'
import { useLanguage } from '@/components/layout/LanguageProvider'

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const proofRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const { copy } = useLanguage()
  const manifesto = copy.identity.manifesto
  const proof = copy.identity.proof

  useEffect(() => {
    const section = sectionRef.current
    const words = wordsRef.current.filter(Boolean)
    const proofNode = proofRef.current

    if (!section || words.length === 0) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setVisible = () => {
      words.forEach((word) => {
        word.style.opacity = '1'
        word.style.filter = 'blur(0px)'
        word.style.transform = 'translate3d(0, 0, 0)'
      })

      if (proofNode) {
        proofNode.style.opacity = '1'
        proofNode.style.filter = 'blur(0px)'
        proofNode.style.transform = 'translate3d(0, 0, 0)'
      }
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024

    if (reduceMotion || isMobile) {
      setVisible()
      return
    }

    const update = () => {
      rafRef.current = null

      const rect = section.getBoundingClientRect()
      const viewport = window.innerHeight || 1
      const scrollable = Math.max(1, rect.height - viewport)
      const progress = clamp(-rect.top / scrollable)
      const revealEnd = 0.92

      words.forEach((word, index) => {
        const wordStart = (index / Math.max(1, words.length - 1)) * 0.24
        const wordProgress = clamp((progress - wordStart) / (revealEnd - wordStart))
        const eased = 1 - Math.pow(1 - wordProgress, 2)
        const blur = (1 - eased) * 7
        const y = (1 - eased) * 14
        const opacity = 0.18 + eased * 0.82

        word.style.opacity = opacity.toFixed(3)
        word.style.filter = `blur(${blur.toFixed(2)}px)`
        word.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
      })

      if (proofNode) {
        const proofProgress = clamp((progress - 0.82) / 0.14)
        const proofEased = 1 - Math.pow(1 - proofProgress, 2)
        proofNode.style.opacity = proofEased.toFixed(3)
        proofNode.style.filter = `blur(${((1 - proofEased) * 8).toFixed(2)}px)`
        proofNode.style.transform = `translate3d(0, ${((1 - proofEased) * 34).toFixed(2)}px, 0)`
      }
    }

    const requestUpdate = () => {
      if (rafRef.current !== null) return
      rafRef.current = requestAnimationFrame(update)
    }

    requestUpdate()
    const timeout = window.setTimeout(requestUpdate, 250)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      window.clearTimeout(timeout)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      setVisible()
    }
  }, [manifesto])

  wordsRef.current = []

  return (
    <section
      className="identity-section"
      ref={sectionRef}
      aria-label="Royal brand positioning"
      style={{
        position: 'relative',
        height: '210vh',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        className="identity-sticky"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          minHeight: '100svh',
          display: 'grid',
          placeItems: 'center',
          padding: 'clamp(96px, 11vh, 128px) clamp(20px, 5vw, 80px) clamp(42px, 6vh, 84px)',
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
            maxHeight: 'calc(100svh - 150px)',
          }}
        >
          <span className="label" style={{ display: 'block', marginBottom: '28px' }}>
            {copy.identity.label}
          </span>

          <h2
            aria-label={manifesto}
            style={{
              margin: 0,
              color: 'var(--text)',
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(34px, 4.15vw, 72px)',
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.048em',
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
                  opacity: 1,
                  filter: 'blur(0px)',
                  transform: 'translate3d(0, 0, 0)',
                  willChange: 'opacity, filter, transform',
                }}
              >
                {word}
              </span>
            ))}
          </h2>

          <div
            className="identity-proof"
            ref={proofRef}
            style={{
              margin: 'clamp(42px, 6vw, 70px) auto 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
              gap: '12px',
              maxWidth: '920px',
              opacity: 1,
              filter: 'blur(0px)',
              transform: 'translate3d(0, 0, 0)',
              willChange: 'opacity, filter, transform',
            }}
          >
            {proof.map(([number, text]) => (
              <div
                className="identity-proof-item"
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
