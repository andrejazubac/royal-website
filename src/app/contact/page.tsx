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
        {/* ── Hero ── full height, heading clears navbar via explicit style */}
        <section
          className="px-container flex flex-col justify-end"
          style={{ paddingTop: '160px', paddingBottom: '80px', minHeight: '60vh' }}
        >
          <span className="label block mb-8">Get in touch</span>
          <h1 className="display-xl max-w-4xl">
            Let&apos;s build
            <br />
            something{' '}
            <span className="text-[#C9A96E]">permanent.</span>
          </h1>
        </section>

        {/* ── Body ── info + form */}
        <section
          className="px-container border-t border-[#2A2520]"
          style={{ paddingTop: '80px', paddingBottom: '120px' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: '80px' }}>

            {/* Left — contact info */}
            <div className="lg:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              <p className="text-[#F0EBE0]" style={{ fontSize: '18px', lineHeight: '1.7' }}>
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
                    <p className="text-[#F0EBE0]" style={{ fontSize: '17px' }}>{val}</p>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #2A2520', paddingTop: '32px' }}>
                <p className="label" style={{ marginBottom: '8px' }}>Response time</p>
                <p style={{ color: '#C5C0BA', fontSize: '15px', lineHeight: '1.6' }}>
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
