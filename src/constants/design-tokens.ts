export const colors = {
  bg:       '#0E0D0B',
  bgSurface:'#161410',
  accent:   '#C9A96E',
  accentMuted: '#A68A56',
  text:     '#F0EBE0',
  textMuted:'#6B6560',
  border:   '#2A2520',
} as const

export const fonts = {
  display: 'var(--font-playfair)',
  body:    'var(--font-inter)',
} as const

export const spacing = {
  sectionY:    'clamp(80px, 10vw, 160px)',
  containerX:  'clamp(20px, 5vw, 80px)',
} as const

export const animation = {
  ease:        'power2.out',
  duration:    0.8,
  stagger:     0.1,
  revealY:     40,
} as const

export const breakpoints = {
  sm:  640,
  md:  768,
  lg:  1024,
  xl:  1280,
  xxl: 1536,
} as const
