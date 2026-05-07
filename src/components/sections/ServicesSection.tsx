'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { Service } from '@/types'

const services: Service[] = [
  {
    number: '01',
    title: 'Residential Construction',
    description:
      'Custom-built homes and villas from foundation to finish. No templates. No shortcuts.',
  },
  {
    number: '02',
    title: 'Interior Architecture',
    description:
      'Structural interior design — walls, materials, light, proportion. Not decoration. Architecture.',
  },
  {
    number: '03',
    title: 'Commercial Spaces',
    description:
      'Office buildings, showrooms, and hospitality venues built to project authority and precision.',
  },
  {
    number: '04',
    title: 'Project Development',
    description:
      'End-to-end development consulting for investors and land developers entering premium markets.',
  },
]

export function ServicesSection() {
  const ref = useScrollReveal<HTMLElement>({ stagger: 0.1 })

  return (
    <section ref={ref} id="services" className="px-container py-section border-t border-[#2A2520]">
      <span className="label mb-16 block" data-reveal>03 — Services</span>

      <div>
        {services.map((service) => (
          <div
            key={service.number}
            className="grid grid-cols-12 gap-4 py-10 border-t border-[#2A2520] group"
            data-reveal
          >
            <span className="col-span-1 label text-[#2A2520] group-hover:text-[#C9A96E] transition-colors duration-300 pt-1">
              {service.number}
            </span>

            <div className="col-span-11 lg:col-span-5">
              <h3 className="display-md text-[#F0EBE0] group-hover:text-[#C9A96E] transition-colors duration-300">
                {service.title}
              </h3>
            </div>

            <p className="col-span-11 col-start-2 lg:col-span-5 lg:col-start-auto text-[#C5C0BA] text-base leading-relaxed mt-2 lg:mt-0 self-end">
              {service.description}
            </p>

            <div className="col-span-1 hidden lg:flex items-end justify-end">
              <span className="label text-[#2A2520] group-hover:text-[#C9A96E] transition-all duration-300 group-hover:translate-x-1">
                &#8594;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
