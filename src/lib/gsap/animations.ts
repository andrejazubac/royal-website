import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function revealFromBottom(
  target: string | Element,
  options?: { delay?: number; duration?: number }
) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? 0.8,
      delay: options?.delay ?? 0,
      ease: 'power2.out',
    }
  )
}

export function revealFromBottomScrollTrigger(
  target: string | Element,
  triggerEl?: string | Element
) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerEl ?? target,
        start: 'top 85%',
        once: true,
      },
    }
  )
}

export function staggerReveal(targets: string, stagger = 0.1) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: targets,
        start: 'top 85%',
        once: true,
      },
    }
  )
}

export function maskReveal(target: string | Element) {
  return gsap.fromTo(
    target,
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.2,
      ease: 'power3.inOut',
    }
  )
}

export function countUp(target: string | Element, endValue: number) {
  const obj = { value: 0 }
  return gsap.to(obj, {
    value: endValue,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: target,
      start: 'top 80%',
      once: true,
    },
    onUpdate() {
      const el = typeof target === 'string'
        ? document.querySelector(target)
        : target
      if (el) el.textContent = Math.round(obj.value).toString()
    },
  })
}

export function parallax(target: string | Element, speed = 0.3) {
  return gsap.to(target, {
    yPercent: speed * 100,
    ease: 'none',
    scrollTrigger: {
      trigger: target,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}
