'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'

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
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        solid
          ? 'bg-[#F5F0E8]/96 backdrop-blur-md border-b border-[#D4C8B4]'
          : 'bg-transparent'
      )}
    >
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '88px', paddingLeft: 'clamp(20px, 5vw, 80px)', paddingRight: 'clamp(20px, 5vw, 80px)' }}>
        {/* Logo */}
        <Link href="/" className="relative z-10 shrink-0">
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
                className="text-sm font-medium uppercase tracking-widest text-[#1C1814] hover:text-[#7A8C68] transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 border border-[#7A8C68]/50 px-6 py-3 text-sm font-medium uppercase tracking-widest text-[#7A8C68] hover:bg-[#7A8C68] hover:text-white hover:border-[#7A8C68] transition-all duration-300"
        >
          Start a project
        </Link>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center gap-[6px] w-10 h-10"
          aria-label="Toggle menu"
        >
          <span className={cn('block h-[1.5px] w-7 bg-[#1C1814] transition-all duration-300 origin-center', open && 'translate-y-[8px] rotate-45')} />
          <span className={cn('block h-[1.5px] w-7 bg-[#1C1814] transition-all duration-300', open && 'opacity-0 scale-x-0')} />
          <span className={cn('block h-[1.5px] w-7 bg-[#1C1814] transition-all duration-300 origin-center', open && '-translate-y-[8px] -rotate-45')} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden absolute inset-x-0 top-full bg-[#F5F0E8] border-t border-[#D4C8B4] px-container pt-10 pb-12 flex flex-col gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-3xl font-light text-[#1C1814] hover:text-[#7A8C68] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center gap-2 bg-[#7A8C68] text-white px-6 py-4 text-sm font-medium uppercase tracking-widest w-fit"
          >
            Start a project
          </Link>
        </div>
      )}
    </header>
  )
}
