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

    mm.add('(min-width: 1024px)', () => {
      // Define total animation timeline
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
      // For N projects, translation is -((N-1)/N)*100% of track width
      const slidePercent = -((projects.length - 1) / projects.length) * 100
      
      tl.to(trackEl, {
        xPercent: slidePercent,
        ease: 'none',
        duration: projects.length * 1.2, // dynamic duration based on count
      })

      // Image Parallax and Text Overlays sync
      projects.forEach((_, index) => {
        // Parallax image shift
        const img = trackEl.querySelector(`[data-img="${index}"]`)
        if (img) {
          // Slide translation duration runs for the length of slide scroll
          const startTime = 1 + (index - 0.5) * (projects.length * 1.2 / (projects.length - 1))
          const endTime = 1 + (index + 0.5) * (projects.length * 1.2 / (projects.length - 1))
          
          tl.fromTo(img, 
            { xPercent: -12 },
            { xPercent: 12, ease: 'none' },
            Math.max(1, startTime)
          )
        }

        // Stagger text overlays
        const textBlock = trackEl.querySelector(`[data-content="${index}"]`)
        if (textBlock) {
          if (index === 0) {
            // First slide is visible initially, fades out as slide moves
            tl.to(textBlock, {
              opacity: 0,
              y: -30,
              ease: 'power2.in',
              duration: 0.4,
            }, 1)
          } else {
            // Middle/Last slides fade in as they approach center, and fade out as they leave
            const totalSlideScroll = projects.length * 1.2
            const step = totalSlideScroll / (projects.length - 1)
            const enterStart = 1 + (index - 1) * step
            
            // Fade in
            tl.fromTo(textBlock,
              { opacity: 0, y: 35 },
              { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 },
              enterStart + (step * 0.3)
            )

            // Fade out if it's not the final slide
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
    <>
      {/* Desktop Cinematic Slider (Pinned on scroll) */}
      <div
        ref={sectionRef}
        className="hidden lg:block"
        style={{
          height: '420vh', // Scrolling track length
          position: 'relative',
          background: 'var(--bg)',
        }}
      >
        <div
          ref={stickyRef}
          style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Header (Fades out on zoom-in) */}
          <div
            ref={headerRef}
            style={{
              position: 'absolute',
              top: '5vh',
              left: 'clamp(20px, 5vw, 80px)',
              right: 'clamp(20px, 5vw, 80px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              zIndex: 10,
            }}
          >
            <div>
              <span className="label" style={{ display: 'block', marginBottom: '10px' }}>
                {copy.work.label}
              </span>
              <h2
                style={{
                  margin: 0,
                  color: 'var(--text)',
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(28px, 2.5vw, 44px)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  fontWeight: 400,
                }}
              >
                {copy.work.title}
              </h2>
            </div>
            <Link
              href="/projects"
              className="label"
              style={{ color: 'var(--accent)', textDecoration: 'none' }}
            >
              {copy.work.allProjects} &#8594;
            </Link>
          </div>

          {/* Zoom Window */}
          <div
            ref={sliderWindowRef}
            style={{
              position: 'relative',
              width: '82%',
              height: '66%',
              borderRadius: '42px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              background: 'var(--bg-surface)',
              boxShadow: '0 42px 140px rgba(0,0,0,0.22)',
            }}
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
                  <div
                    key={project._id}
                    style={{
                      width: '100vw',
                      height: '100%',
                      position: 'relative',
                      flexShrink: 0,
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
                      style={{
                        position: 'absolute',
                        left: '9vw',
                        right: '9vw',
                        bottom: '9vh',
                        zIndex: 2,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: '40px',
                      }}
                    >
                      <div style={{ maxWidth: '720px' }}>
                        <span
                          className="label"
                          style={{
                            color: 'rgba(255,255,255,0.72)',
                            marginBottom: '14px',
                            display: 'block',
                          }}
                        >
                          {project.category} / {project.year}
                        </span>
                        <h3
                          style={{
                            margin: 0,
                            color: '#fff',
                            fontFamily: 'var(--font-playfair)',
                            fontSize: 'clamp(36px, 5.2vw, 84px)',
                            lineHeight: 0.96,
                            fontWeight: 400,
                            letterSpacing: '-0.025em',
                          }}
                        >
                          {project.title}
                        </h3>
                        <p
                          style={{
                            marginTop: '16px',
                            color: 'rgba(255,255,255,0.76)',
                            fontSize: '15px',
                            fontFamily: 'var(--font-inter)',
                          }}
                        >
                          {project.location}
                        </p>
                      </div>

                      <Link
                        href={`/projects/${project.slug.current}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '14px',
                          minHeight: '52px',
                          padding: '0 28px',
                          borderRadius: '999px',
                          background: 'var(--accent)',
                          color: 'var(--bg)',
                          textDecoration: 'none',
                          fontFamily: 'var(--font-inter)',
                          fontSize: '12px',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          boxShadow: '0 12px 34px rgba(0,0,0,0.15)',
                          cursor: 'none',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {copy.work.view} &#8594;
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Fallback Layout (Standard Grid) */}
      <section
        className="block lg:hidden px-container"
        style={{
          paddingTop: 'clamp(90px,10vw,160px)',
          paddingBottom: 'clamp(90px,10vw,160px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '32px',
            alignItems: 'end',
            marginBottom: 'clamp(42px, 6vw, 76px)',
          }}
        >
          <div>
            <span className="label" style={{ display: 'block', marginBottom: '22px' }}>
              {copy.work.label}
            </span>
            <h2
              style={{
                margin: 0,
                color: 'var(--text)',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(44px, 6vw, 96px)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
                fontWeight: 400,
                maxWidth: '760px',
              }}
            >
              {copy.work.title}
            </h2>
          </div>
          <Link
            href="/projects"
            className="label"
            style={{ color: 'var(--accent)', textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            {copy.work.allProjects} &#8594;
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 390px), 1fr))',
            gap: 'clamp(18px, 3vw, 34px)',
            alignItems: 'stretch',
          }}
        >
          {projects.slice(0, 3).map((project, index) => {
            const isPrimary = index === 0
            const imgSrc = project.coverImage
              ? imageUrl(project.coverImage, { width: isPrimary ? 1400 : 900, quality: 82 })
              : PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length]

            return (
              <Link
                key={project._id}
                href={`/projects/${project.slug.current}`}
                className="group"
                style={{
                  position: 'relative',
                  minHeight: isPrimary ? 'min(620px, 68vh)' : 'min(342px, 38vh)',
                  gridRow: isPrimary ? 'span 2' : undefined,
                  display: 'block',
                  overflow: 'hidden',
                  borderRadius: '42px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-surface)',
                  textDecoration: 'none',
                  boxShadow: '0 32px 110px rgba(0,0,0,0.13)',
                }}
              >
                <Image
                  src={imgSrc}
                  alt={project.title}
                  fill
                  sizes={
                    isPrimary ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 40vw'
                  }
                  className="transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 36%, rgba(0,0,0,0.72) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 'clamp(20px, 3vw, 40px)',
                    right: 'clamp(20px, 3vw, 40px)',
                    bottom: 'clamp(20px, 3vw, 40px)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '24px',
                    alignItems: 'end',
                  }}
                >
                  <div>
                    <p
                      className="label"
                      style={{ color: 'rgba(255,255,255,0.68)', marginBottom: '10px' }}
                    >
                      {project.category} / {project.year}
                    </p>
                    <h3
                      style={{
                        margin: 0,
                        color: '#fff',
                        fontFamily: 'var(--font-playfair)',
                        fontSize: isPrimary ? 'clamp(38px, 5vw, 78px)' : 'clamp(28px, 3vw, 46px)',
                        lineHeight: 0.98,
                        fontWeight: 400,
                        letterSpacing: '-0.025em',
                      }}
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{
                        marginTop: '10px',
                        color: 'rgba(255,255,255,0.72)',
                        fontSize: '14px',
                      }}
                    >
                      {project.location}
                    </p>
                  </div>
                  <span
                    className="label transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                    style={{
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {copy.work.view} <span style={{ fontSize: '14px', lineHeight: 1 }}>&#8594;</span>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
