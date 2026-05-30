'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/components/layout/LanguageProvider'
import { imageUrl } from '@/lib/sanity/image'
import type { ProjectCardData } from '@/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const PLACEHOLDER_IMAGES = ['/carousel/hero-1.jpg', '/carousel/hero-2.jpg', '/carousel/hero-3.jpg']

export function WorkSectionView({ projects }: { projects: ProjectCardData[] }) {
  const { copy } = useLanguage()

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

    if (!triggerEl || !stickyEl || !headerEl || !windowEl || !trackEl || projects.length === 0) return

    const mm = gsap.matchMedia()

    // Mobile / Tablet configuration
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

      // STAGE 1: Zoom the centered card to full screen
      tl.to(windowEl, {
        width: '100vw',
        height: '100svh',
        borderRadius: '0px',
        borderWidth: '0px',
        ease: 'power2.inOut',
        duration: 1,
      })

      tl.to(headerEl, {
        opacity: 0,
        y: -30,
        ease: 'power2.inOut',
        duration: 0.8,
      }, 0)

      // STAGE 2: Slide projects horizontally
      const slidePercent = -((projects.length - 1) / projects.length) * 100
      
      tl.to(trackEl, {
        xPercent: slidePercent,
        ease: 'none',
        duration: projects.length * 1.2,
      })

      // Image Parallax and Text Overlays sync
      projects.forEach((_, index) => {
        const img = trackEl.querySelector(`[data-img="${index}"]`)
        if (img) {
          const startTime = 1 + (index - 0.5) * (projects.length * 1.2 / (projects.length - 1))
          tl.fromTo(img, 
            { xPercent: -10 },
            { xPercent: 10, ease: 'none' },
            Math.max(1, startTime)
          )
        }

        const textBlock = trackEl.querySelector(`[data-content="${index}"]`)
        if (textBlock) {
          if (index === 0) {
            tl.to(textBlock, {
              opacity: 0,
              y: -25,
              ease: 'power2.in',
              duration: 0.4,
            }, 1)
          } else {
            const totalSlideScroll = projects.length * 1.2
            const step = totalSlideScroll / (projects.length - 1)
            const enterStart = 1 + (index - 1) * step
            
            tl.fromTo(textBlock,
              { opacity: 0, y: 25 },
              { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 },
              enterStart + (step * 0.3)
            )

            if (index < projects.length - 1) {
              tl.to(textBlock, {
                opacity: 0,
                y: -25,
                ease: 'power2.in',
                duration: 0.4,
              }, enterStart + step)
            }
          }
        }
      })

      // STAGE 3: Zoom final card back out to standard card frame
      tl.to(windowEl, {
        width: '90%',
        height: '70%',
        borderRadius: '24px',
        borderWidth: '1px',
        ease: 'power2.inOut',
        duration: 1,
      })

      tl.to(headerEl, {
        opacity: 1,
        y: 0,
        ease: 'power2.inOut',
        duration: 0.8,
      }, '>-0.8')
    })

    // Desktop configuration
    mm.add('(min-width: 1024px)', () => {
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

      // STAGE 1: Zoom the centered card to full screen
      tl.to(windowEl, {
        width: '100vw',
        height: '100vh',
        borderRadius: '0px',
        borderWidth: '0px',
        ease: 'power2.inOut',
        duration: 1,
      })

      tl.to(headerEl, {
        opacity: 0,
        y: -40,
        ease: 'power2.inOut',
        duration: 0.8,
      }, 0)

      // STAGE 2: Slide projects horizontally
      const slidePercent = -((projects.length - 1) / projects.length) * 100
      
      tl.to(trackEl, {
        xPercent: slidePercent,
        ease: 'none',
        duration: projects.length * 1.2,
      })

      // Image Parallax and Text Overlays sync
      projects.forEach((_, index) => {
        const img = trackEl.querySelector(`[data-img="${index}"]`)
        if (img) {
          const startTime = 1 + (index - 0.5) * (projects.length * 1.2 / (projects.length - 1))
          
          tl.fromTo(img, 
            { xPercent: -12 },
            { xPercent: 12, ease: 'none' },
            Math.max(1, startTime)
          )
        }

        const textBlock = trackEl.querySelector(`[data-content="${index}"]`)
        if (textBlock) {
          if (index === 0) {
            tl.to(textBlock, {
              opacity: 0,
              y: -30,
              ease: 'power2.in',
              duration: 0.4,
            }, 1)
          } else {
            const totalSlideScroll = projects.length * 1.2
            const step = totalSlideScroll / (projects.length - 1)
            const enterStart = 1 + (index - 1) * step
            
            tl.fromTo(textBlock,
              { opacity: 0, y: 35 },
              { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 },
              enterStart + (step * 0.3)
            )

            if (index < projects.length - 1) {
              tl.to(textBlock, {
                opacity: 0,
                y: -35,
                ease: 'power2.in',
                duration: 0.4,
              }, enterStart + step)
            }
          }
        }
      })

      // STAGE 3: Zoom final card back out to standard card frame
      tl.to(windowEl, {
        width: '82%',
        height: '66%',
        borderRadius: '42px',
        borderWidth: '1px',
        ease: 'power2.inOut',
        duration: 1,
      })

      tl.to(headerEl, {
        opacity: 1,
        y: 0,
        ease: 'power2.inOut',
        duration: 0.8,
      }, '>-0.8')
    })

    return () => {
      mm.revert()
    }
  }, [projects])

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-[var(--bg)] h-[380vh] lg:h-[420vh]"
    >
      <div
        ref={stickyRef}
        className="relative w-full overflow-hidden flex flex-col justify-center items-center h-[100svh] lg:h-[100vh]"
      >
        {/* Header (Fades out on zoom-in) */}
        <div
          ref={headerRef}
          className="absolute top-[4vh] lg:top-[5vh] left-[5vw] lg:left-[9vw] right-[5vw] lg:right-[9vw] flex justify-between items-end z-10 gap-4"
        >
          <div>
            <span className="label block mb-1.5 lg:mb-2.5">
              {copy.work.label}
            </span>
            <h2 className="m-0 text-[var(--text)] font-playfair font-normal leading-[1.1] tracking-[-0.02em] text-[clamp(22px,4vw,44px)]">
              {copy.work.title}
            </h2>
          </div>
          <Link
            href="/projects"
            className="label text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors no-underline whitespace-nowrap text-[10px] lg:text-xs pb-1"
          >
            {copy.work.allProjects} &#8594;
          </Link>
        </div>

        {/* Zoom Window */}
        <div
          ref={sliderWindowRef}
          style={{
            position: 'relative',
            boxShadow: '0 42px 140px rgba(0,0,0,0.22)',
            border: '1px solid var(--border)',
            background: 'var(--bg-surface)',
          }}
          className="w-[90%] lg:w-[82%] h-[70%] lg:h-[66%] rounded-[24px] lg:rounded-[42px] overflow-hidden"
        >
          {/* Track (contains projects horizontally) */}
          <div
            ref={trackRef}
            style={{
              display: 'flex',
              height: '100%',
              width: `${projects.length * 100}%`,
              willChange: 'transform',
            }}
          >
            {projects.map((project, index) => {
              const imgSrc = project.coverImage
                ? imageUrl(project.coverImage, { width: 1600, quality: 85 })
                : PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length]

              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug.current}`}
                  className="group relative block h-full w-screen shrink-0 select-none cursor-none overflow-hidden"
                  style={{
                    width: '100vw',
                    height: '100%',
                  }}
                >
                  {/* Image Wrapper for Parallax */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      data-img={index}
                      style={{
                        position: 'absolute',
                        inset: '-10% -20%',
                        width: '140%',
                        height: '120%',
                      }}
                    >
                      <Image
                        src={imgSrc}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        priority={index === 0}
                        className="transition-transform duration-[800ms] ease-out group-hover:scale-[1.04]"
                        style={{
                          objectFit: 'cover',
                          pointerEvents: 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* Vignette Overlay */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.85) 100%)',
                      zIndex: 1,
                    }}
                  />

                  {/* Text overlays (pinned to slider viewport bottom-left) */}
                  <div
                    data-content={index}
                    className="absolute left-[5vw] lg:left-[9vw] right-[5vw] lg:right-[9vw] bottom-[5vh] lg:bottom-[9vh] z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 lg:gap-10"
                  >
                    <div className="max-w-full lg:max-w-[720px]">
                      <span className="label block text-[rgba(255,255,255,0.72)] mb-2 lg:mb-3.5">
                        {project.category} / {project.year}
                      </span>
                      <h3 className="m-0 text-white font-playfair font-normal leading-[0.96] tracking-[-0.025em] text-[clamp(26px,5.2vw,84px)]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 lg:mt-4 text-[rgba(255,255,255,0.76)] text-[14px] lg:text-[15px] font-inter">
                        {project.location}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-3.5 min-h-[48px] lg:min-h-[52px] px-6 lg:px-7 rounded-full bg-[var(--accent)] text-[var(--bg)] font-inter font-bold text-[11px] lg:text-[12px] tracking-wider uppercase shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--accent-hover)] shrink-0 self-start lg:self-auto">
                      {copy.work.view} &#8594;
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
