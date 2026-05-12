'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const services = [
  {
    number: '01',
    title: 'Residential Construction',
    description: 'Private residences, apartments, villas, and renovations delivered with architectural control.',
    image: '/carousel/hero-1.jpg',
  },
  {
    number: '02',
    title: 'Interior Design',
    description: 'Interior concepts, material palettes, joinery, lighting, and finishing decisions with lasting restraint.',
    image: '/carousel/hero-2.jpg',
  },
  {
    number: '03',
    title: 'Commercial Spaces',
    description: 'Retail, office, hospitality, and public-facing interiors shaped to communicate trust and status.',
    image: '/carousel/hero-3.jpg',
  },
  {
    number: '04',
    title: 'Project Delivery',
    description: 'Procurement, site coordination, weekly reporting, contractor control, and final handover.',
    image: '/carousel/hero-4.jpg',
  },
]

export function ServicesSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.1 })
  const [active, setActive] = useState(0)

  return (
    <section
      ref={ref}
      id="services"
      className="px-container"
      style={{
        paddingTop: 'clamp(90px, 10vw, 160px)',
        paddingBottom: 'clamp(90px, 10vw, 160px)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 'clamp(40px, 7vw, 96px)',
          alignItems: 'start',
        }}
      >
        <div>
          <span className="label" data-reveal style={{ display: 'block', marginBottom: '26px' }}>
            03 - Services
          </span>

          <h2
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
            Construction and interiors, managed as one standard.
          </h2>

          <div style={{ marginTop: '56px', borderTop: '1px solid var(--border)' }}>
            {services.map((service, index) => (
              <button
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

                <span>
                  <span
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

                <span className="label" style={{ color: active === index ? 'var(--accent)' : 'var(--border)' }}>
                  View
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
              Signature capability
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
  )
}
