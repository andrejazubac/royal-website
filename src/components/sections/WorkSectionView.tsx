'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/layout/LanguageProvider'
import { imageUrl } from '@/lib/sanity/image'
import type { ProjectCardData } from '@/types'

const PLACEHOLDER_IMAGES = ['/carousel/hero-1.jpg', '/carousel/hero-2.jpg', '/carousel/hero-3.jpg']

export function WorkSectionView({ projects }: { projects: ProjectCardData[] }) {
  const { copy } = useLanguage()

  return (
    <section className="px-container" style={{ paddingTop: 'clamp(90px,10vw,160px)', paddingBottom: 'clamp(90px,10vw,160px)', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '32px', alignItems: 'end', marginBottom: 'clamp(42px, 6vw, 76px)' }}>
        <div>
          <span className="label" style={{ display: 'block', marginBottom: '22px' }}>{copy.work.label}</span>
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
            : PLACEHOLDER_IMAGES[index]

          return (
            <Link
              key={project._id}
              href={`/projects/${project.slug.current}`}
              className="group"
              style={{
                position: 'relative',
                minHeight: isPrimary ? 'min(720px, 78vh)' : 'min(342px, 38vh)',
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
                sizes={isPrimary ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 40vw'}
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
                  <p className="label" style={{ color: 'rgba(255,255,255,0.68)', marginBottom: '10px' }}>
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
                  <p style={{ marginTop: '10px', color: 'rgba(255,255,255,0.72)', fontSize: '14px' }}>{project.location}</p>
                </div>
                <span 
                  className="label transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]" 
                  style={{ color: '#fff', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  {copy.work.view} <span style={{ fontSize: '14px', lineHeight: 1 }}>&#8594;</span>
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
