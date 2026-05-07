'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 127, suffix: '',   label: 'Projects completed' },
  { value: 18,  suffix: '+',  label: 'Years of experience' },
  { value: 100, suffix: '%',  label: 'Client retention' },
]

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = sectionRef.current!.querySelector(`[data-count="${i}"]`)
        if (!el) return
        const obj = { value: 0 }
        gsap.to(obj, {
          value: stat.value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          onUpdate() {
            el.textContent = Math.round(obj.value) + stat.suffix
          },
        })
      })

      gsap.fromTo(
        sectionRef.current!.querySelectorAll('[data-reveal]'),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="px-container py-section bg-[#161410] border-y border-[#2A2520]"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col gap-3 md:border-r md:border-[#2A2520] last:border-0 md:px-12 first:pl-0"
            data-reveal
          >
            <span
              data-count={i}
              className="text-[#F0EBE0]"
              style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(52px, 6vw, 96px)',
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              0{stat.suffix}
            </span>
            <span className="label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
