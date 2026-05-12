'use client'

import { useLanguage } from '@/components/layout/LanguageProvider'

export function ProjectGridEmpty() {
  const { copy } = useLanguage()

  return (
    <div className="py-20 text-center">
      <p className="body-lg">{copy.projectsPage.empty}</p>
    </div>
  )
}
