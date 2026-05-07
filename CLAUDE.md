# Royal Construction — Project Rules

## Stack
- Next.js 16, TypeScript strict, Tailwind CSS v4
- GSAP + ScrollTrigger for scroll animations
- Lenis for smooth scroll (always active globally)
- Framer Motion for page transitions and component mount/exit
- Sanity CMS for projects and content
- Resend for contact form emails

## Design System
- See `src/constants/design-tokens.ts` for all colors, fonts, spacing
- Background: #0E0D0B | Accent: #C9A96E | Text: #F0EBE0
- Display font: Playfair Display (serif)
- Body font: Inter (sans-serif)

## Visual Rules
- NO shadcn default components
- NO colorful SaaS gradients
- NO generic card grids with icons
- NO hero with centered title + two buttons + mockup image
- NO animations that bounce, spin, or pulse
- Editorial spacing: sections have min 120px vertical padding
- Typography contrast: display headlines clamp(48px, 8vw, 120px)
- Asymmetric layouts — sections are not the same height

## Animation Rules
- Scroll reveals: opacity 0→1, y: 40px→0, ease: "power2.out", no bounce
- Page load: ROYAL preloader mask reveal (clip-path)
- Hover on CTA: magnetic button effect
- Hover on images: scale 1.0→1.04, 0.6s ease
- Custom cursor: thin circle, global
- Count-up on stats when entering viewport

## Architecture Rules
- Server Components for static content (SEO, fast load)
- 'use client' only when needed (animations, interactions, forms)
- All GSAP animations defined in `src/lib/gsap/animations.ts`
- Design tokens as TypeScript constants, Tailwind reads from CSS vars
- Lazy load gallery: only load project images when project page opens

## File Structure
- `src/components/sections/` — homepage sections
- `src/components/layout/` — NavBar, Footer, Cursor, SmoothScroll
- `src/components/ui/` — atomic components (Button, Typography)
- `src/components/gallery/` — project gallery components
- `src/lib/gsap/` — all GSAP animation functions
- `src/lib/sanity/` — Sanity client, queries, image helpers
- `src/constants/` — design tokens
- `src/types/` — TypeScript interfaces
- `src/hooks/` — custom hooks

## Content (replace placeholders)
- Hero bg: replace `[HERO_IMAGE]` with actual project photo
- Services images: replace `[SERVICE_IMAGE_N]`
- Work section: data comes from Sanity CMS
- Logo: `/public/logo.png`

## Environment Variables Required
See `.env.local.example`
