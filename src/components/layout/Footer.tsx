'use client'

import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        borderTop: '1px solid #D4C8B4',
        paddingLeft: 'clamp(20px, 5vw, 80px)',
        paddingRight: 'clamp(20px, 5vw, 80px)',
        paddingTop: '96px',
        paddingBottom: '48px',
        background: '#EDE6D8',
      }}
    >
      {/* Top row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '48px', paddingBottom: '64px' }}>

        {/* Brand */}
        <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <Image
            src="/logo.png"
            alt="Royal Construction"
            width={220}
            height={80}
            style={{ height: '96px', width: 'auto', display: 'block', alignSelf: 'flex-start' }}
          />
          <p style={{ color: '#5A4E40', fontSize: '18px', lineHeight: '1.75', maxWidth: '360px' }}>
            Precision-built interiors and architectural spaces
            for clients who expect permanence.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              color: '#7A8C68', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              textDecoration: 'none', fontFamily: 'var(--font-inter)',
            }}
          >
            Start a project &#8594;
          </Link>
        </div>

        {/* Navigate */}
        <div style={{ gridColumn: '7 / span 3', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="label">Navigate</p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none' }}>
            {[['Services', '/#services'], ['Projects', '/projects'], ['Process', '/#process'], ['Contact', '/contact']].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{ color: '#5A4E40', fontSize: '16px', textDecoration: 'none', transition: 'color 0.3s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#7A8C68')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#5A4E40')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div style={{ gridColumn: '10 / span 3', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="label">Contact</p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none' }}>
            {['contact@royal.com', '+381 XX XXX XXXX', 'Belgrade, Serbia'].map((item) => (
              <li key={item} style={{ color: '#5A4E40', fontSize: '16px' }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ borderTop: '1px solid #D4C8B4', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ color: '#A8998A', fontSize: '13px' }}>
          &copy; {year} Royal Construction. All rights reserved.
        </p>
        <p style={{ color: '#7A8C68', fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-inter)' }}>
          Built to last.
        </p>
      </div>
    </footer>
  )
}
