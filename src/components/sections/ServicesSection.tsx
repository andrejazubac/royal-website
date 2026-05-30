'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useLanguage } from '@/components/layout/LanguageProvider'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ServicesSection() {
  const desktopRevealRef = useScrollReveal<HTMLElement>({ stagger: 0.1 })
  const [active, setActive] = useState(0)
  const { copy } = useLanguage()
  const services = copy.services.items

  const sectionRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const sliderWindowRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const triggerEl = sectionRef.current
    const stickyEl = stickyRef.current
    const headerEl = headerRef.current
    const windowEl = sliderWindowRef.current
    const trackEl = trackRef.current

    if (!triggerEl || !stickyEl || !headerEl || !windowEl || !trackEl) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 1023px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          pin: stickyEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.1,
          anticipatePin: 1,
        },
      })

      // Set initial 3D rotation of cube
      gsap.set(trackEl, { transformPerspective: 1200, rotateY: 0 })

      // Scroll bound rotation of cube
      tl.to(trackEl, {
        rotateY: -270,
        ease: 'none',
        duration: 3,
      })

      // Animate opacities to create depth of field
      services.forEach((_, index) => {
        const face = trackEl.querySelector(`[data-face="${index}"]`)
        if (face) {
          if (index === 0) {
            tl.to(face, {
              opacity: 0.15,
              ease: 'power1.out',
              duration: 0.8,
            }, 0.2)
          } else {
            const step = 3 / (services.length - 1)
            const enterStart = (index - 1) * step
            
            tl.fromTo(face,
              { opacity: 0.15 },
              { opacity: 1, ease: 'power1.inOut', duration: 0.6 },
              enterStart + 0.2
            )

            if (index < services.length - 1) {
              tl.to(face, {
                opacity: 0.15,
                ease: 'power1.inOut',
                duration: 0.6,
              }, enterStart + step + 0.2)
            }
          }
        }
      })
    })

    return () => {
      mm.revert()
    }
  }, [services])

  return (
    <>
      {/* Desktop Services Section (Hover List + Sticky Image Preview) */}
      <section
        ref={desktopRevealRef}
        id="services"
        className="hidden lg:block px-container"
        style={{
          paddingTop: 'clamp(90px, 10vw, 160px)',
          paddingBottom: 'clamp(90px, 10vw, 160px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div
          className="services-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 'clamp(40px, 7vw, 96px)',
            alignItems: 'start',
          }}
        >
          <div>
            <span className="label" data-reveal style={{ display: 'block', marginBottom: '26px' }}>
              {copy.services.label}
            </span>

            <h2
              className="services-title"
              data-reveal
              style={{
                margin: 0,
                color: 'var(--text)',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(42px, 5.6vw, 88px)',
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                fontWeight: 400,
                maxWidth: '760px',
              }}
            >
              {copy.services.title}
            </h2>

            <div style={{ marginTop: '56px', borderTop: '1px solid var(--border)' }}>
              {services.map((service, index) => (
                <button
                  className="service-row"
                  key={service.number}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  data-reveal
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr auto',
                    gap: '20px',
                    alignItems: 'center',
                    padding: '26px 0',
                    border: 0,
                    borderBottom: '1px solid var(--border)',
                    background: 'transparent',
                    textAlign: 'left',
                  }}
                >
                  <span className="label" style={{ color: active === index ? 'var(--accent)' : 'var(--text-dim)' }}>
                    {service.number}
                  </span>

                  <span className="service-content">
                    <span
                      className="service-title"
                      style={{
                        display: 'block',
                        color: active === index ? 'var(--accent)' : 'var(--text)',
                        fontFamily: 'var(--font-playfair)',
                        fontSize: 'clamp(28px, 3vw, 46px)',
                        lineHeight: 1,
                        transition: 'color 0.3s',
                      }}
                    >
                      {service.title}
                    </span>
                    <span
                      className="service-description"
                      style={{
                        display: 'block',
                        maxWidth: '620px',
                        marginTop: '12px',
                        color: 'var(--text-muted)',
                        fontSize: '15px',
                        lineHeight: 1.65,
                      }}
                    >
                      {service.description}
                    </span>
                  </span>

                  <span className="label service-action" style={{ color: active === index ? 'var(--accent)' : 'var(--border)' }}>
                    {copy.services.view}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            data-reveal
            style={{
              position: 'sticky',
              top: '120px',
              minHeight: 'min(560px, 72vh)',
              borderRadius: '40px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              boxShadow: '0 34px 120px rgba(0,0,0,0.16)',
            }}
          >
            <Image
              key={services[active].image}
              src={services[active].image}
              alt={`${services[active].title} by Royal`}
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              priority
              style={{
                objectFit: 'cover',
                filter: 'contrast(1.04) saturate(0.95)',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 28%, rgba(0,0,0,0.54) 100%)',
              }}
            />
            <div style={{ position: 'absolute', left: 28, right: 28, bottom: 28 }}>
              <p className="label" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 10 }}>
                {copy.services.previewLabel}
              </p>
              <p
                style={{
                  margin: 0,
                  color: '#fff',
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(30px, 3vw, 52px)',
                  lineHeight: 1,
                }}
              >
                {services[active].title}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Services Section (Interactive 3D Prism Carousel) */}
      <div
        ref={sectionRef}
        className="block lg:hidden relative w-full bg-[var(--bg)] h-[380vh]"
        style={{ borderTop: '1px solid var(--border)' }}
      >
        <div
          ref={stickyRef}
          className="relative w-full overflow-hidden flex flex-col justify-center items-center h-[100svh]"
        >
          {/* Header */}
          <div
            ref={headerRef}
            className="absolute top-[4vh] left-[5vw] right-[5vw] flex justify-between items-end z-10 gap-4"
          >
            <div>
              <span className="label block mb-1.5">{copy.services.label}</span>
              <h2 className="m-0 text-[var(--text)] font-playfair font-normal leading-[1.1] tracking-[-0.02em] text-[clamp(22px,4.5vw,34px)]">
                {copy.services.title}
              </h2>
            </div>
          </div>

          {/* Perspective 3D Wrapper */}
          <div
            ref={sliderWindowRef}
            style={{
              position: 'relative',
              width: '100%',
              height: '55vh',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              perspective: '1200px',
              perspectiveOrigin: '50% 50%',
              overflow: 'visible',
            }}
          >
            {/* 3D Cube/Prism Track */}
            <div
              ref={trackRef}
              style={{
                position: 'relative',
                width: '70vw',
                height: '48vh',
                maxHeight: '480px',
                minHeight: '320px',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              {services.map((service, index) => (
                <div
                  key={service.number}
                  data-face={index}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    borderRadius: '24px',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    boxShadow: '0 24px 70px rgba(0,0,0,0.22)',
                    transform: `rotateY(${index * 90}deg) translateZ(35vw)`,
                    opacity: index === 0 ? 1 : 0.15,
                    background: 'var(--bg-surface)',
                  }}
                >
                  {/* Service Image */}
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      priority={index === 0}
                      style={{ objectFit: 'cover', pointerEvents: 'none' }}
                    />
                  </div>

                  {/* Vignette Overlay */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.85) 100%)',
                      zIndex: 1,
                    }}
                  />

                  {/* Content Overlay */}
                  <div
                    data-content={index}
                    className="absolute left-[5vw] right-[5vw] bottom-[4vh] z-10 flex flex-col items-start gap-2.5"
                  >
                    <span className="label block text-[rgba(255,255,255,0.72)]">
                      {service.number}
                    </span>
                    <h3 className="m-0 text-white font-playfair font-normal leading-[0.98] tracking-[-0.025em] text-[clamp(22px,5.5vw,34px)]">
                      {service.title}
                    </h3>
                    <p className="m-0 max-w-[95%] text-[rgba(255,255,255,0.76)] text-[13px] leading-relaxed font-inter">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
