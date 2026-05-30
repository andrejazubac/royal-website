'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/components/layout/LanguageProvider'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export function TransformationSection() {
  const { copy } = useLanguage()
  const scrollRevealRef = useScrollReveal<HTMLElement>({ stagger: 0.1 })
  
  const projects = copy.transformation.projects
  const [activeProjIndex, setActiveProjIndex] = useState(0)
  const currentProject = projects[activeProjIndex]

  const containerRef = useRef<HTMLDivElement>(null)
  const [sliderPos, setSliderPos] = useState(50) // Percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percentage)
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only drag on left click
    if (e.button !== 0 && e.pointerType === 'mouse') return
    setIsDragging(true)
    handleMove(e.clientX)
  }

  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent) => {
      if (!isDragging) return
      handleMove(e.clientX)
    }

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX)
      }
    }

    const handleGlobalUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMove)
      window.addEventListener('touchmove', handleGlobalTouchMove, { passive: true })
      window.addEventListener('mouseup', handleGlobalUp)
      window.addEventListener('touchend', handleGlobalUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove)
      window.removeEventListener('touchmove', handleGlobalTouchMove)
      window.removeEventListener('mouseup', handleGlobalUp)
      window.removeEventListener('touchend', handleGlobalUp)
    }
  }, [isDragging])

  // Reset slider position on project change for a clean animation feel
  const selectProject = (index: number) => {
    if (index === activeProjIndex) return
    setSliderPos(50)
    setActiveProjIndex(index)
  }

  return (
    <section
      ref={scrollRevealRef}
      id="evolution"
      className="px-container py-section"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Subtle Gradient Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '5%',
          top: '20%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 8%, transparent), transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        className="transformation-grid"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: 'clamp(40px, 8vw, 110px)',
          alignItems: 'center',
        }}
      >
        {/* Info Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
          <div>
            <span className="label" data-reveal style={{ display: 'block', marginBottom: '22px' }}>
              {copy.transformation.label}
            </span>
            <h2
              className="display-lg"
              data-reveal
              style={{
                margin: 0,
                color: 'var(--text)',
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              {copy.transformation.title}
            </h2>
            <p
              className="body-lg"
              data-reveal
              style={{
                marginTop: '18px',
                color: 'var(--text-muted)',
                fontSize: '16px',
                lineHeight: 1.6,
              }}
            >
              {copy.transformation.subtitle}
            </p>
          </div>

          {/* Project Navigation Tabs */}
          <div
            data-reveal
            className="transformation-tabs"
            style={{
              display: 'flex',
              gap: '12px',
              borderBottom: '1px solid var(--border)',
              paddingBottom: '18px',
              marginTop: '10px',
            }}
          >
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => selectProject(idx)}
                style={{
                  padding: '10px 22px',
                  borderRadius: '999px',
                  border: idx === activeProjIndex ? '1px solid var(--accent)' : '1px solid var(--border)',
                  background: idx === activeProjIndex ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : 'transparent',
                  color: idx === activeProjIndex ? 'var(--accent)' : 'var(--text-muted)',
                  fontSize: '13px',
                  fontWeight: 650,
                  cursor: 'none',
                  transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              >
                {proj.title}
              </button>
            ))}
          </div>

          {/* Dynamic Content Details */}
          <div style={{ minHeight: '160px', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    className="label"
                    style={{
                      fontSize: '11px',
                      background: 'var(--border)',
                      color: 'var(--text-muted)',
                      padding: '4px 12px',
                      borderRadius: '4px',
                    }}
                  >
                    {currentProject.category}
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: 'var(--text)',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '17px',
                    lineHeight: 1.7,
                    fontWeight: 400,
                  }}
                >
                  {currentProject.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Visual Slider Column */}
        <div
          data-reveal
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1 / 1',
              borderRadius: '38px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              boxShadow: '0 42px 140px rgba(0,0,0,0.18)',
              userSelect: 'none',
              touchAction: 'none',
            }}
          >
            {/* "After" Image (Underneath) */}
            <Image
              src={currentProject.afterImg}
              alt={currentProject.afterLabel}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
              style={{
                objectFit: 'cover',
                pointerEvents: 'none',
              }}
            />
            
            {/* Label - After (Bottom Right) */}
            <div
              className="hidden md:block"
              style={{
                position: 'absolute',
                right: '24px',
                bottom: '24px',
                background: 'rgba(14, 13, 11, 0.65)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '8px 14px',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            >
              {currentProject.afterLabel}
            </div>

            {/* "Before" Image Wrapper (Overlay) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${sliderPos}%`,
                overflow: 'hidden',
                zIndex: 2,
                borderRight: '1px solid transparent', // Avoid visual artifacts
              }}
            >
              {/* "Before" Image itself. It must have the parent container's full width */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100vw',
                  height: '100%',
                }}
              >
                <Image
                  src={currentProject.beforeImg}
                  alt={currentProject.beforeLabel}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  style={{
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* Label - Before (Bottom Left) */}
              <div
                className="hidden md:block"
                style={{
                  position: 'absolute',
                  left: '24px',
                  bottom: '24px',
                  background: 'rgba(14, 13, 11, 0.65)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  zIndex: 4,
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {currentProject.beforeLabel}
              </div>
            </div>

            {/* Divider Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${sliderPos}%`,
                width: '1px',
                background: 'var(--accent)',
                zIndex: 3,
                pointerEvents: 'none',
                boxShadow: '0 0 10px rgba(0,0,0,0.5)',
              }}
            />

            {/* Drag Handle Knob */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: `${sliderPos}%`,
                transform: 'translate(-50%, -50%)',
                width: '46px',
                height: '46px',
                borderRadius: '999px',
                border: '1.5px solid var(--accent)',
                background: isDragging
                  ? 'var(--accent)'
                  : 'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
                color: isDragging ? 'var(--bg)' : 'var(--text)',
                backdropFilter: 'blur(12px)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'ew-resize',
                zIndex: 4,
                boxShadow: '0 12px 34px rgba(0,0,0,0.3)',
                transition: 'background-color 0.2s, color 0.2s, transform 0.2s',
              }}
            >
              <svg
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  color: 'inherit',
                  transform: isDragging ? 'scale(0.92)' : 'scale(1)',
                  transition: 'transform 0.2s',
                }}
              >
                <path
                  d="M5 9L1 5L5 1M13 1L17 5L13 9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Labels (Visible on mobile/tablet, hidden on desktop) */}
          <div
            className="flex md:hidden justify-between gap-4 mt-2 px-2"
            style={{
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <div 
              style={{ 
                color: 'var(--text-muted)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                padding: '10px 16px',
                borderRadius: '16px',
                flex: 1,
                textAlign: 'center',
                fontSize: '11px',
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}
            >
              {currentProject.beforeLabel}
            </div>
            <div 
              style={{ 
                color: 'var(--text)',
                background: 'color-mix(in srgb, var(--accent) 15%, var(--bg-surface))',
                border: '1px solid var(--accent)',
                padding: '10px 16px',
                borderRadius: '16px',
                flex: 1,
                textAlign: 'center',
                fontSize: '11px',
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
            >
              {currentProject.afterLabel}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
