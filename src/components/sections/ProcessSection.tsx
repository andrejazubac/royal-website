'use client'

import { useEffect, useRef, useState } from 'react'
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
  const containerRef = useRef<HTMLDivElement>(null)
  const firstCircleRef = useRef<HTMLDivElement>(null)
  const lastCircleRef = useRef<HTMLDivElement>(null)
  const activePathRef = useRef<SVGPathElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  const [pathD, setPathD] = useState('')

  // Calculate coordinates to draw line connecting step numbers
  useEffect(() => {
    const updateLine = () => {
      const firstNode = firstCircleRef.current
      const lastNode = lastCircleRef.current
      const containerNode = containerRef.current
      if (!firstNode || !lastNode || !containerNode) return

      const firstRect = firstNode.getBoundingClientRect()
      const lastRect = lastNode.getBoundingClientRect()
      const containerRect = containerNode.getBoundingClientRect()

      const startX = firstRect.left + firstRect.width / 2 - containerRect.left
      const startY = firstRect.top + firstRect.height / 2 - containerRect.top
      const endX = lastRect.left + lastRect.width / 2 - containerRect.left
      const endY = lastRect.top + lastRect.height / 2 - containerRect.top

      setPathD(`M ${startX} ${startY} L ${endX} ${endY}`)
    }

    updateLine()
    window.addEventListener('resize', updateLine)
    const timeout = setTimeout(updateLine, 120)

    return () => {
      window.removeEventListener('resize', updateLine)
      clearTimeout(timeout)
    }
  }, [steps])

  // GSAP ScrollTrigger animation
  useEffect(() => {
    const section = sectionRef.current
    const path = activePathRef.current
    const cards = cardsRef.current.filter(Boolean)

    if (!section || !path || cards.length === 0) return

    const pathLength = path.getTotalLength()
    
    // Set initial dasharray for drawing animation
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })

    // 1. Draw SVG path
    tl.to(path, {
      strokeDashoffset: 0,
      ease: 'power2.inOut',
      duration: 1.6,
    })

    // 2. Stagger fade-in step cards
    tl.fromTo(cards,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, ease: 'power2.out', duration: 0.8, stagger: 0.18 },
      0.3 // start stagger shortly after path begins drawing
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section) t.kill()
      })
    }
  }, [pathD])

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
      <div className="mb-16 lg:mb-24">
        <span className="label block mb-4">{copy.process.label}</span>
        <h2 className="m-0 text-[var(--text)] font-playfair font-normal leading-[1.05] tracking-[-0.03em] text-[clamp(32px,5.4vw,86px)] max-w-[800px]">
          {copy.process.title}
        </h2>
      </div>

      {/* Timeline Grid Wrapper */}
      <div ref={containerRef} className="relative">
        {/* SVG Flow Line (Auto-calculated responsive coordinates) */}
        {pathD && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
            <defs>
              <marker
                id="process-arrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 2 L 6 5 L 0 8 z" fill="var(--accent)" />
              </marker>
            </defs>
            {/* Background Base Path */}
            <path
              d={pathD}
              stroke="var(--border)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Active Drawing Path */}
            <path
              ref={activePathRef}
              d={pathD}
              stroke="var(--accent)"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#process-arrow)"
            />
          </svg>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 lg:gap-14 relative z-10">
          {steps.map((step, index) => (
            <div
              key={step.number}
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className="flex flex-row md:flex-col items-start gap-6 md:gap-0 relative z-10"
              style={{ opacity: 0 }}
            >
              {/* Step Number Circle */}
              <div
                ref={index === 0 ? firstCircleRef : index === steps.length - 1 ? lastCircleRef : null}
                className="w-[50px] h-[50px] md:w-[54px] md:h-[54px] rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)] flex items-center justify-center font-inter font-bold text-[12px] shrink-0 z-10"
              >
                {step.number}
              </div>

              {/* Text Content */}
              <div className="flex-1 md:mt-6">
                <h3 className="m-0 font-playfair font-normal text-[20px] md:text-[22px] lg:text-[26px] leading-tight text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="m-0 mt-2.5 md:mt-3.5 text-[var(--text-muted)] text-[14px] lg:text-[15px] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
