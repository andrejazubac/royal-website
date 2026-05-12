'use client'

import { useLanguage } from '@/components/layout/LanguageProvider'

export function ProjectsPageHeader() {
  const { copy } = useLanguage()

  return (
    <div className="px-container pt-40 pb-16" style={{ borderBottom: '1px solid var(--border)' }}>
      <span className="label block mb-6">{copy.projectsPage.label}</span>
      <h1 className="display-xl max-w-2xl">
        {copy.projectsPage.titleA}
        <br />
        {copy.projectsPage.titleB}
      </h1>
    </div>
  )
}
