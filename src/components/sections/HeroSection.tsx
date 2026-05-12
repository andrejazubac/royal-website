'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

type HeroSlide = {
  src: string
  eyebrow: string
  title: string
  copy: string
  location: string
}

const slides: HeroSlide[] = [
  {
    src: '/carousel/hero-1.jpg',
    eyebrow: 'Royal Construction',
    title: 'Projects Built To Last',
    copy: 'Construction and interior design for spaces that demand precision, permanence, and restraint.',
    location: 'Moscow / Belgrade / Private Residences',
  },
  {
    src: '/carousel/hero-2.jpg',
    eyebrow: 'Interior Architecture',
    title: 'Material, Light, Proportion',
    copy: 'We shape interiors through structure, atmosphere, detailing, and a disciplined construction process.',
    location: 'Residential and commercial interiors',
  },
  {
    src: '/carousel/hero-3.jpg',
    eyebrow: 'Built With Control',
    title: 'From Vision To Finished Space',
    copy: 'A senior-led process for clients who expect clarity, quality, and spaces that hold their value.',
    location: 'Construction / Renovation / Delivery',
  },
  {
    src: '/carousel/hero-4.jpg',
    eyebrow: 'Selected Work',
    title: 'Quiet Luxury In Detail',
    copy: 'Every project is treated as a long-term architectural decision, not a quick visual upgrade.',
    location: 'Details, finishes, and site moments',
  },
]

export function HeroSection() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()
  const slide = slides[active]

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const progressItems = useMemo(() => slides.map((_, index) => index), [])

  return (
    <section
      aria-label="Royal Construction featured work carousel"
      style={{
        position: 'relative',
        minHeight: '100svh',
        overflow: 'hidden',
        background: 'var(--bg)',
        isolation: 'isolate',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', inset: 0, zIndex: 0 }}
        >
          <motion.div
            initial={{ scale: reduceMotion ? 1 : 1.045 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 6.5, ease: 'linear' }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Image
              src={slide.src}
              alt={`${slide.title} - Royal Construction`}
              fill
              priority={active === 0}
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(90deg, color-mix(in srgb, var(--bg) 55%, transparent) 0%, rgba(0,0,0,0.16) 43%, color-mix(in srgb, var(--bg) 42%, transparent) 100%), linear-gradient(180deg, rgba(0,0,0,0.24) 0%, transparent 32%, color-mix(in srgb, var(--bg) 76%, transparent) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0 0 auto 0',
          height: '160px',
          zIndex: 2,
          background: 'linear-gradient(to bottom, color-mix(in srgb, var(--bg) 42%, transparent), transparent)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 3,
          minHeight: '100svh',
          display: 'grid',
          gridTemplateRows: '1fr auto',
          padding: 'clamp(108px, 12vh, 150px) clamp(20px, 5vw, 80px) clamp(24px, 4vw, 44px)',
        }}
      >
        <div
          style={{
            display: 'grid',
            placeItems: 'center',
            textAlign: 'center',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 34, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -18, filter: 'blur(6px)' }}
              transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: 'min(980px, 92vw)',
              }}
            >
              <span
                className="label"
                style={{
                  color: '#fff',
                  textShadow: '0 1px 24px rgba(0,0,0,0.35)',
                  marginBottom: '18px',
                }}
              >
                {slide.eyebrow}
              </span>

              <h1
                style={{
                  margin: 0,
                  color: '#fff',
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(54px, 7.8vw, 128px)',
                  fontWeight: 400,
                  lineHeight: 0.9,
                  letterSpacing: '-0.035em',
                  textWrap: 'balance',
                  textShadow: '0 2px 42px rgba(0,0,0,0.38)',
                }}
              >
                {slide.title}
              </h1>

              <p
                style={{
                  marginTop: '24px',
                  maxWidth: '610px',
                  color: 'rgba(255,255,255,0.86)',
                  fontSize: 'clamp(16px, 1.6vw, 20px)',
                  lineHeight: 1.7,
                  textShadow: '0 1px 24px rgba(0,0,0,0.45)',
                }}
              >
                {slide.copy}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  marginTop: '30px',
                }}
              >
                <Link
                  href="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    minHeight: '52px',
                    padding: '0 28px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.82)',
                    color: '#17130f',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    backdropFilter: 'blur(18px)',
                    boxShadow: '0 18px 70px rgba(0,0,0,0.22)',
                  }}
                >
                  Start a project
                  <span aria-hidden="true">&#8594;</span>
                </Link>

                <Link
                  href="/projects"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '52px',
                    padding: '0 24px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.28)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    backdropFilter: 'blur(18px)',
                    background: 'rgba(255,255,255,0.12)',
                  }}
                >
                  View work
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'end',
            gap: '24px',
          }}
        >
          <p
            className="label hidden md:block"
            style={{
              color: 'rgba(255,255,255,0.68)',
              textShadow: '0 1px 18px rgba(0,0,0,0.4)',
            }}
          >
            {slide.location}
          </p>

          <div
            role="tablist"
            aria-label="Select hero image"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              maxWidth: 'calc(100vw - 40px)',
              overflowX: 'auto',
              padding: '10px',
              borderRadius: '28px',
              background: 'rgba(255,255,255,0.22)',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(18px)',
              boxShadow: '0 18px 80px rgba(0,0,0,0.2)',
            }}
          >
            {progressItems.map((index) => (
              <button
                key={slides[index].src}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActive(index)}
                style={{
                  position: 'relative',
                  flex: '0 0 auto',
                  width: active === index ? 'clamp(68px, 18vw, 92px)' : 'clamp(54px, 15vw, 70px)',
                  height: active === index ? 'clamp(48px, 12vw, 58px)' : 'clamp(42px, 11vw, 48px)',
                  overflow: 'hidden',
                  borderRadius: '20px',
                  border: active === index ? '2px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.24)',
                  background: 'rgba(255,255,255,0.2)',
                  padding: 0,
                  transition: 'width 0.35s ease, height 0.35s ease, border-color 0.35s ease',
                  boxShadow: active === index ? '0 12px 34px rgba(0,0,0,0.25)' : 'none',
                }}
              >
                <Image
                  src={slides[index].src}
                  alt=""
                  fill
                  sizes="100px"
                  style={{
                    objectFit: 'cover',
                    filter: active === index ? 'saturate(1.05) contrast(1.04)' : 'grayscale(0.25) brightness(0.74)',
                  }}
                />
              </button>
            ))}
          </div>

          <p
            className="label hidden md:block"
            style={{
              justifySelf: 'end',
              color: 'rgba(255,255,255,0.68)',
              textShadow: '0 1px 18px rgba(0,0,0,0.4)',
            }}
          >
            {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  )
}
