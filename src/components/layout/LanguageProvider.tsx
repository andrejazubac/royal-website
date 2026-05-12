'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Locale, siteCopy, type SiteCopy } from '@/lib/content/site-copy'

type LanguageContextValue = {
  locale: Locale
  copy: SiteCopy
  toggleLocale: () => void
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  copy: siteCopy.en,
  toggleLocale: () => {},
  setLocale: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const saved = localStorage.getItem('royal-locale')
    if (saved === 'en' || saved === 'ru') setLocaleState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    localStorage.setItem('royal-locale', locale)
  }, [locale])

  const setLocale = (nextLocale: Locale) => setLocaleState(nextLocale)
  const toggleLocale = () => setLocaleState((current) => (current === 'en' ? 'ru' : 'en'))

  const value = useMemo(
    () => ({
      locale,
      copy: siteCopy[locale],
      toggleLocale,
      setLocale,
    }),
    [locale]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
