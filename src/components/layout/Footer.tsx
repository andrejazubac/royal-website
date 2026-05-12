'use client'

import Image from 'next/image'
import Link from 'next/link'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        padding: 'clamp(76px, 8vw, 120px) clamp(20px, 5vw, 80px) 40px',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(42px, 8vw, 120px)',
          alignItems: 'end',
          paddingBottom: '70px',
        }}
      >
        <div>
          <Image
            src="/logo.png"
            alt="Royal Construction"
            width={220}
            height={80}
            style={{ width: 'clamp(110px, 12vw, 180px)', height: 'auto', display: 'block', marginBottom: '28px' }}
          />
          <p
            style={{
              margin: 0,
              maxWidth: '820px',
              color: 'var(--text)',
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(38px, 5.8vw, 92px)',
              lineHeight: 0.96,
              letterSpacing: '-0.035em',
            }}
          >
            Projects built to last beyond the trend.
          </p>
        </div>

        <Link
          href="/contact"
          style={{
            minHeight: '58px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '14px',
            borderRadius: '999px',
            border: '1px solid var(--border)',
            color: 'var(--accent)',
            textDecoration: 'none',
            padding: '0 24px',
            fontFamily: 'var(--font-inter)',
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          Start a project &#8594;
        </Link>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '32px',
          paddingTop: '34px',
          borderTop: '1px solid var(--border)',
        }}
      >
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7 }}>
          Construction and interior design for residential and commercial spaces in Russia and beyond.
        </p>

        <div>
          <p className="label" style={{ marginBottom: '14px' }}>Navigate</p>
          <div style={{ display: 'grid', gap: '10px' }}>
            {[
              ['Work', '/projects'],
              ['Services', '/#services'],
              ['Process', '/#process'],
              ['Contact', '/contact'],
            ].map(([label, href]) => (
              <Link key={href} href={href} style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '15px' }}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="label" style={{ marginBottom: '14px' }}>Contact</p>
          <div style={{ display: 'grid', gap: '10px', color: 'var(--text-muted)', fontSize: '15px' }}>
            <span>contact@royal.com</span>
            <span>+381 XX XXX XXXX</span>
            <span>Russia / Serbia</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '56px', color: 'var(--text-dim)', fontSize: '13px' }}>
        <span>&copy; {year} Royal Construction. All rights reserved.</span>
        <span style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 700 }}>Built to last.</span>
      </div>
    </footer>
  )
}
