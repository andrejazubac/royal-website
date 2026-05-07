'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'
import { useTheme } from './ThemeProvider'

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Work',     href: '/projects' },
  { label: 'Process',  href: '/#process' },
  { label: 'Contact',  href: '/contact' },
]

export function NavBar() {
  const navRef = useRef<HTMLElement>(null)
  const [solid, setSolid] = useState(false)
  const [open,  setOpen]  = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(navRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power2.out' }
    )
  }, [])

  return (
    <header
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.5s, border-color 0.5s',
        background: solid ? 'color-mix(in srgb, var(--bg) 96%, transparent)' : 'transparent',
        borderBottom: solid ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: solid ? 'blur(12px)' : 'none',
      }}
    >
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '88px', paddingLeft: 'clamp(20px, 5vw, 80px)', paddingRight: 'clamp(20px, 5vw, 80px)' }}>

        {/* Logo */}
        <Link href="/" style={{ position: 'relative', zIndex: 10, flexShrink: 0 }}>
          <Image
            src="/logo.png"
            alt="Royal Construction"
            width={220}
            height={80}
            style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  fontSize: '11px', fontWeight: 500,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: 'var(--text)', textDecoration: 'none',
                  fontFamily: 'var(--font-inter)', transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'transparent', border: '1px solid var(--border)',
              padding: '8px 14px', transition: 'border-color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <span style={{ fontSize: '14px', lineHeight: 1 }}>
              {theme === 'dark' ? '○' : '●'}
            </span>
            <span style={{
              fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-dim)',
            }}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          {/* CTA */}
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              border: '1px solid color-mix(in srgb, var(--accent) 50%, transparent)',
              padding: '10px 22px',
              fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--accent)',
              textDecoration: 'none', fontFamily: 'var(--font-inter)',
              transition: 'background 0.3s, color 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'var(--bg)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent)' }}
          >
            Start a project
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center gap-[6px] w-10 h-10"
          aria-label="Toggle menu"
        >
          <span className={cn('block h-[1.5px] w-7 transition-all duration-300 origin-center', open && 'translate-y-[8px] rotate-45')} style={{ background: 'var(--text)' }} />
          <span className={cn('block h-[1.5px] w-7 transition-all duration-300', open && 'opacity-0 scale-x-0')} style={{ background: 'var(--text)' }} />
          <span className={cn('block h-[1.5px] w-7 transition-all duration-300 origin-center', open && '-translate-y-[8px] -rotate-45')} style={{ background: 'var(--text)' }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', paddingLeft: 'clamp(20px,5vw,80px)', paddingRight: 'clamp(20px,5vw,80px)', paddingTop: '40px', paddingBottom: '48px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ fontSize: 'clamp(28px,6vw,40px)', fontWeight: 300, color: 'var(--text)', textDecoration: 'none', fontFamily: 'var(--font-playfair)', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '8px' }}>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--accent)', color: 'var(--bg)', padding: '16px 24px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', fontFamily: 'var(--font-inter)' }}
            >
              Start a project
            </Link>
            <button
              onClick={toggle}
              style={{ border: '1px solid var(--border)', padding: '15px 18px', background: 'transparent', color: 'var(--text-dim)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-inter)' }}
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
