'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { Service } from '@/types'

const services: Service[] = [
  {
    number: '01',
    title: 'Residential Construction',
    description: 'Custom-built homes and villas from foundation to finish. No templates. No shortcuts.',
  },
  {
    number: '02',
    title: 'Interior Architecture',
    description: 'Structural interior design — walls, materials, light, proportion. Not decoration. Architecture.',
  },
  {
    number: '03',
    title: 'Commercial Spaces',
    description: 'Office buildings, showrooms, and hospitality venues built to project authority and precision.',
  },
  {
    number: '04',
    title: 'Project Development',
    description: 'End-to-end development consulting for investors and land developers entering premium markets.',
  },
]

export function ServicesSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.1 })

  return (
    <section ref={ref} id="services" className="px-container py-section" style={{ borderTop: '1px solid var(--border)' }}>
      <span className="label mb-16 block" data-reveal>03 — Services</span>

      <div>
        {services.map((service) => (
          <div
            key={service.number}
            className="grid grid-cols-12 gap-4 py-10 group"
            style={{ borderTop: '1px solid var(--border)' }}
            data-reveal
          >
            <span
              className="col-span-1 label pt-1 transition-colors duration-300"
              style={{ color: 'var(--border)' }}
            >
              {service.number}
            </span>

            <div className="col-span-11 lg:col-span-5">
              <h3
                className="display-md transition-colors duration-300"
                style={{ color: 'var(--text)' }}
              >
                {service.title}
              </h3>
            </div>

            <p className="col-span-11 col-start-2 lg:col-span-5 lg:col-start-auto text-base leading-relaxed mt-2 lg:mt-0 self-end" style={{ color: 'var(--text-muted)' }}>
              {service.description}
            </p>

            <div className="col-span-1 hidden lg:flex items-end justify-end">
              <span className="label transition-all duration-300" style={{ color: 'var(--border)' }}>
                &#8594;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
