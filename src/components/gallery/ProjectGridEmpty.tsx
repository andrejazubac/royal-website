'use client'

import { useLanguage } from '@/components/layout/LanguageProvider'

export function ProjectGridEmpty() {
  const { copy } = useLanguage()

  return (
    <div className="py-24 text-center max-w-md mx-auto">
      <div 
        className="inline-flex items-center gap-3 px-8 py-6 rounded-[24px] border border-[var(--border)]"
        style={{
          background: 'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
          boxShadow: '0 16px 54px rgba(0,0,0,0.04)',
        }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-pulse" />
        <p className="label m-0 normal-case text-[14px]" style={{ color: 'var(--text-muted)' }}>
          {copy.projectsPage.empty}
        </p>
      </div>
    </div>
  )
}
