'use client'

import { useLanguage } from '@/components/layout/LanguageProvider'

export function ProjectsPageHeader() {
  const { copy } = useLanguage()

  return (
    <div className="relative px-container pt-44 pb-20 overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: '140%',
          background: 'radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%)',
          filter: 'blur(60px)',
          opacity: 0.8,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div className="relative z-1">
        <span className="label block mb-6 tracking-[0.2em]">{copy.projectsPage.label}</span>
        <h1 className="display-xl max-w-4xl text-balance">
          {copy.projectsPage.titleA}
          <br />
          <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}>
            {copy.projectsPage.titleB}
          </span>
        </h1>
      </div>
    </div>
  )
}
