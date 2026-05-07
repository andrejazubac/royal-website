'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { y?: number; delay?: number; stagger?: number }
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const targets = ref.current.querySelectorAll('[data-reveal]')
    const els = targets.length > 0 ? targets : [ref.current]

    const ctx = gsap.context(() => {
      gsap.fromTo(
        els,
        { opacity: 0, y: options?.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: options?.delay ?? 0,
          stagger: options?.stagger ?? 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [options?.y, options?.delay, options?.stagger])

  return ref
}
