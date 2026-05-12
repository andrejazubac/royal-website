'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'

const glassStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.18)',
  border: '1px solid rgba(255,255,255,0.22)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 18px 70px rgba(0,0,0,0.18)',
}

export function NavBar() {
  const navRef = useRef<HTMLElement>(null)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const { copy, toggleLocale } = useLanguage()
  const links = [
    { label: copy.nav.work, href: '/projects' },
    { label: copy.nav.services, href: '/#services' },
    { label: copy.nav.process, href: '/#process' },
    { label: copy.nav.contact, href: '/contact' },
  ]

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(
      navRef.current,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: 'power2.out' }
    )
  }, [])

  return (
    <header
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        padding: '18px clamp(16px, 4vw, 48px)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        style={{
          pointerEvents: 'auto',
          width: 'min(760px, 100%)',
          minHeight: '60px',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <Link
          href="/"
          aria-label="Royal home"
          style={{
            ...glassStyle,
            width: '60px',
            height: '60px',
            borderRadius: '999px',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}
        >
          <Image
            src="/logo.png"
            alt="Royal"
            width={140}
            height={60}
            priority
            style={{
              width: '46px',
              height: '46px',
              objectFit: 'contain',
              filter: solid ? 'none' : 'drop-shadow(0 6px 20px rgba(0,0,0,0.28))',
            }}
          />
        </Link>

        <div
          className="hidden md:flex"
          style={{
            ...glassStyle,
            minHeight: '60px',
            borderRadius: '999px',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            padding: '0 10px',
          }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '42px',
                padding: '0 18px',
                borderRadius: '999px',
                color: '#fff',
                textDecoration: 'none',
                fontFamily: 'var(--font-inter)',
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '-0.01em',
                textShadow: '0 1px 20px rgba(0,0,0,0.35)',
                transition: 'background 0.25s, color 0.25s',
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = 'rgba(255,255,255,0.22)'
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = 'transparent'
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="hidden sm:flex"
            style={{
              ...glassStyle,
              height: '46px',
              alignItems: 'center',
              gap: '8px',
              borderRadius: '999px',
              padding: '0 16px',
              color: '#fff',
              fontFamily: 'var(--font-inter)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            <span aria-hidden="true">{theme === 'dark' ? '○' : '●'}</span>
            {theme === 'dark' ? copy.nav.light : copy.nav.dark}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Toggle language"
            style={{
              ...glassStyle,
              height: '46px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '999px',
              padding: '0 15px',
              color: '#fff',
              fontFamily: 'var(--font-inter)',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {copy.nav.language}
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden"
            aria-label="Toggle menu"
            style={{
              ...glassStyle,
              width: '52px',
              height: '52px',
              borderRadius: '999px',
              display: 'grid',
              placeItems: 'center',
              padding: 0,
            }}
          >
            <span style={{ display: 'flex', width: '22px', flexDirection: 'column', gap: '5px' }}>
              <span
                className={cn(open && 'translate-y-[6px] rotate-45')}
                style={{ height: '2px', width: '22px', background: '#fff', transition: 'transform 0.25s, opacity 0.25s' }}
              />
              <span
                className={cn(open && 'opacity-0')}
                style={{ height: '2px', width: '22px', background: '#fff', transition: 'transform 0.25s, opacity 0.25s' }}
              />
              <span
                className={cn(open && '-translate-y-[8px] -rotate-45')}
                style={{ height: '2px', width: '22px', background: '#fff', transition: 'transform 0.25s, opacity 0.25s' }}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div
          style={{
            ...glassStyle,
            pointerEvents: 'auto',
            position: 'absolute',
            top: '88px',
            left: '16px',
            right: '16px',
            borderRadius: '30px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
          }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontFamily: 'var(--font-playfair)',
                fontSize: '36px',
                lineHeight: 1,
              }}
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={toggle}
            style={{
              alignSelf: 'flex-start',
              marginTop: '8px',
              border: '1px solid rgba(255,255,255,0.24)',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.16)',
              color: '#fff',
              padding: '14px 18px',
              fontFamily: 'var(--font-inter)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {theme === 'dark' ? copy.nav.lightMode : copy.nav.darkMode}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            style={{
              alignSelf: 'flex-start',
              border: '1px solid rgba(255,255,255,0.24)',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.16)',
              color: '#fff',
              padding: '14px 18px',
              fontFamily: 'var(--font-inter)',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {copy.nav.language}
          </button>
        </div>
      )}
    </header>
  )
}
