'use client'

import { ContactForm } from '@/components/sections/ContactForm'
import { useLanguage } from '@/components/layout/LanguageProvider'

export function ContactPageContent() {
  const { copy } = useLanguage()

  return (
    <main>
      <section
        className="px-container flex flex-col justify-end"
        style={{ paddingTop: '160px', paddingBottom: '80px', minHeight: '60vh' }}
      >
        <span className="label block mb-8">{copy.contactPage.label}</span>
        <h1 className="display-xl max-w-4xl">
          {copy.contactPage.titleA}
          <br />
          {copy.contactPage.titleB}{' '}
          <span style={{ color: 'var(--accent)' }}>{copy.contactPage.titleAccent}</span>
        </h1>
      </section>

      <section
        className="px-container"
        style={{ borderTop: '1px solid var(--border)', paddingTop: '80px', paddingBottom: '120px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: '80px' }}>
          <div className="lg:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            <p style={{ color: 'var(--text)', fontSize: '18px', lineHeight: '1.7' }}>
              {copy.contactPage.intro}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {[
                [copy.contactPage.email, 'contact@royal.com'],
                [copy.contactPage.phone, '+381 XX XXX XXXX'],
                [copy.contactPage.location, 'Russia / Serbia'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="label" style={{ marginBottom: '8px' }}>{label}</p>
                  <p style={{ color: 'var(--text)', fontSize: '17px' }}>{value}</p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
              <p className="label" style={{ marginBottom: '8px' }}>{copy.contactPage.responseTime}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.6' }}>
                {copy.contactPage.responseCopy}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
