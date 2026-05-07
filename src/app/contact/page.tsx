import { NavBar }      from '@/components/layout/NavBar'
import { Footer }      from '@/components/layout/Footer'
import { ContactForm } from '@/components/sections/ContactForm'

export const metadata = {
  title: 'Contact — Royal Construction',
  description: 'Start a project with Royal Construction.',
}

export default function ContactPage() {
  return (
    <>
      <NavBar />

      <main>
        {/* ── Hero ── */}
        <section
          className="px-container flex flex-col justify-end"
          style={{ paddingTop: '160px', paddingBottom: '80px', minHeight: '60vh' }}
        >
          <span className="label block mb-8">Get in touch</span>
          <h1 className="display-xl max-w-4xl">
            Let&apos;s build
            <br />
            something{' '}
            <span style={{ color: 'var(--accent)' }}>permanent.</span>
          </h1>
        </section>

        {/* ── Body ── info + form */}
        <section
          className="px-container"
          style={{ borderTop: '1px solid var(--border)', paddingTop: '80px', paddingBottom: '120px' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: '80px' }}>

            {/* Left — contact info */}
            <div className="lg:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              <p style={{ color: 'var(--text)', fontSize: '18px', lineHeight: '1.7' }}>
                We take on a limited number of projects per year to ensure every
                client receives our full attention.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {[
                  ['Email',    'contact@royal.com'],      // [REPLACE]
                  ['Phone',    '+381 XX XXX XXXX'],        // [REPLACE]
                  ['Location', 'Belgrade, Serbia'],        // [REPLACE]
                ].map(([lbl, val]) => (
                  <div key={lbl}>
                    <p className="label" style={{ marginBottom: '8px' }}>{lbl}</p>
                    <p style={{ color: 'var(--text)', fontSize: '17px' }}>{val}</p>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
                <p className="label" style={{ marginBottom: '8px' }}>Response time</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.6' }}>
                  We respond within 24 hours on business days.
                </p>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
