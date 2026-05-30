'use client'

import { ContactForm } from '@/components/sections/ContactForm'
import { useLanguage } from '@/components/layout/LanguageProvider'

export function ContactPageContent() {
  const { copy } = useLanguage()

  return (
    <main>
      <section
        className="relative px-container flex flex-col justify-end overflow-hidden"
        style={{ paddingTop: '160px', paddingBottom: '80px', minHeight: '60vh' }}
      >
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
          <span className="label block mb-8 tracking-[0.2em]">{copy.contactPage.label}</span>
          <h1 className="display-xl max-w-4xl text-balance">
            {copy.contactPage.titleA}
            <br />
            {copy.contactPage.titleB}{' '}
            <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}>
              {copy.contactPage.titleAccent}
            </span>
          </h1>
        </div>
      </section>

      <section
        className="px-container"
        style={{ borderTop: '1px solid var(--border)', paddingTop: '80px', paddingBottom: '120px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: '80px' }}>
          <div className="lg:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            <p style={{ color: 'var(--text)', fontSize: '18px', lineHeight: '1.7', margin: 0 }}>
              {copy.contactPage.intro}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                [copy.contactPage.email, 'contact@royal.com', 'mailto:contact@royal.com'],
                [copy.contactPage.phone, '+381 XX XXX XXXX', 'tel:+381XXXXXXXX'],
                [copy.contactPage.location, 'Russia / Serbia', null],
              ].map(([label, value, link]) => {
                const inner = (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '84px 1fr',
                      gap: '14px',
                      alignItems: 'center',
                      padding: '16px 24px',
                      borderRadius: '999px',
                      background: 'color-mix(in srgb, var(--bg-surface) 78%, transparent)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 16px 54px rgba(0,0,0,0.03)',
                      textAlign: 'left',
                      transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }}
                    className={link ? "hover:border-[var(--accent)] hover:translate-x-1 duration-300" : ""}
                  >
                    <span className="label text-[11px] text-[var(--accent)]">{label as string}</span>
                    <span style={{ color: 'var(--text)', fontSize: '15px', fontWeight: 650 }} className="truncate">
                      {value as string}
                    </span>
                  </div>
                )

                if (link) {
                  return (
                    <a
                      key={label as string}
                      href={link}
                      className="block"
                      style={{ textDecoration: 'none', cursor: 'none' }}
                    >
                      {inner}
                    </a>
                  )
                }

                return <div key={label as string}>{inner}</div>
              })}
            </div>

            <div 
              style={{ 
                padding: '24px 28px',
                borderRadius: '24px',
                border: '1px solid var(--border)',
                background: 'color-mix(in srgb, var(--bg-surface) 35%, transparent)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <p className="label m-0 text-[11px]">{copy.contactPage.responseTime}</p>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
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
