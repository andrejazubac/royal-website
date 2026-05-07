import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'text'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
  external?: boolean
}

export function Button({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  children,
  className,
  external,
}: ButtonProps) {
  const base = 'inline-flex items-center gap-2 font-medium uppercase tracking-widest transition-all duration-300'

  const variants = {
    primary: 'bg-[#C9A96E] text-[#0E0D0B] hover:bg-[#A68A56]',
    ghost:   'border border-[#2A2520] text-[#F0EBE0] hover:border-[#C9A96E] hover:text-[#C9A96E]',
    text:    'text-[#C9A96E] hover:text-[#F0EBE0] underline-offset-4 hover:underline',
  }

  const sizes = {
    sm: 'px-4 py-2 text-[10px]',
    md: 'px-6 py-3 text-[11px]',
    lg: 'px-8 py-4 text-[12px]',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
