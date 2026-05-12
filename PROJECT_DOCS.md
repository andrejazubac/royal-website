# Royal Construction — Project Documentation

## Pregled

Premium website za građevinsku kompaniju Royal Construction iz Beograda. Fokus je na editorial dizajnu, animacijama i high-end prezentaciji projekata. Sajt je izgrađen da izgleda kao portfolio studio agencija sa Awwwards nivoa.

---

## Tech Stack

| Kategorija | Tehnologija | Verzija |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.5 |
| Jezik | TypeScript (strict mode) | 5.x |
| Stilovi | Tailwind CSS v4 | 4.x |
| Animacije | GSAP + ScrollTrigger | 3.15 |
| Smooth scroll | Lenis | 1.3.23 |
| Page transitions | Framer Motion | 12.x |
| CMS | Sanity v5 | 5.24 |
| Email | Resend | 6.x |
| 3D grafika | Three.js + React Three Fiber | 0.184 |
| Forme | React Hook Form + Zod | 7.x / 4.x |
| Galerija | yet-another-react-lightbox | 3.x |
| Runtime | React 19 | 19.2.4 |

---

## Arhitektura projekta

```
royalsite/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # Homepage (Server Component)
│   │   ├── layout.tsx                # Root layout — fonti, ThemeProvider, Lenis
│   │   ├── globals.css               # CSS varijable za oba tema, tipografija
│   │   ├── contact/
│   │   │   └── page.tsx              # Kontakt stranica
│   │   ├── projects/
│   │   │   ├── page.tsx              # Lista svih projekata
│   │   │   └── [slug]/page.tsx       # Pojedinačni projekat (dinamička ruta)
│   │   ├── studio/[[...tool]]/       # Sanity Studio (embedded)
│   │   └── api/contact/route.ts      # API endpoint — šalje email via Resend
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── NavBar.tsx            # Fiksna navigacija, scroll-solid efekat, theme toggle
│   │   │   ├── Footer.tsx            # Footer sa linkovima i kontaktom
│   │   │   ├── ThemeProvider.tsx     # React Context za dark/light mode
│   │   │   ├── CustomCursor.tsx      # Custom kursor — tanka kružnica koja prati miš
│   │   │   └── SmoothScrollProvider.tsx  # Lenis smooth scroll (globalno)
│   │   │
│   │   ├── sections/                 # Homepage sekcije (redom)
│   │   │   ├── HeroSection.tsx       # Full-height hero sa slikom i GSAP animacijom
│   │   │   ├── IdentitySection.tsx   # "We are not a construction company" — tekstualna sekcija
│   │   │   ├── ServicesSection.tsx   # 4 usluge u listi sa hover efektom
│   │   │   ├── StatsSection.tsx      # Count-up animacija (127 projekata, 18+ godina...)
│   │   │   ├── ProcessSection.tsx    # 4 koraka procesa rada
│   │   │   ├── WorkSection.tsx       # Featured projekti iz Sanity CMS (Server Component)
│   │   │   ├── TestimonialsSection.tsx  # Jedan citat klijenta
│   │   │   ├── CTASection.tsx        # "Your next space starts with one call"
│   │   │   ├── Logo3DSection.tsx     # Three.js 3D logo sekcija (dynamic import, no SSR)
│   │   │   └── _Logo3DCanvas.tsx     # Three.js canvas (privatna komponenta)
│   │   │
│   │   ├── gallery/
│   │   │   ├── ProjectGrid.tsx       # Grid svih projekata (Server Component)
│   │   │   ├── ProjectCard.tsx       # Kartica projekta sa slikom
│   │   │   └── ProjectLightbox.tsx   # Klik na sliku → lightbox galerija
│   │   │
│   │   └── ui/
│   │       └── Button.tsx            # Reusable dugme (primary / ghost / text varijanta)
│   │
│   ├── lib/
│   │   ├── sanity/
│   │   │   ├── client.ts             # Sanity klijent (useCdn u produkciji)
│   │   │   ├── queries.ts            # GROQ upiti (allProjects, featured, bySlug, slugs)
│   │   │   └── image.ts             # imageUrl helper za Sanity slike
│   │   ├── gsap/
│   │   │   └── animations.ts        # Centralizovane GSAP animacije
│   │   └── utils.ts                 # cn() helper (clsx + tailwind-merge)
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.ts       # GSAP scroll reveal hook (opacity + y)
│   │   └── useMediaQuery.ts         # Responsive helper hook
│   │
│   ├── types/
│   │   ├── index.ts                 # Re-export svih tipova
│   │   └── project.ts               # Project, ProjectCardData, GalleryImage interfejsi
│   │
│   ├── constants/
│   │   └── design-tokens.ts         # Boje, fontovi, spacing, animacije kao TS konstante
│   │
│   └── sanity/
│       └── schemaTypes/
│           └── project.ts           # Sanity schema za projekat (sva polja)
│
├── public/
│   └── logo.png                     # Logo fajl
│
├── sanity.config.ts                 # Sanity Studio konfiguracija
├── sanity.cli.ts                    # Sanity CLI konfiguracija
├── next.config.ts                   # Next.js konfiguracija (image domains)
└── .env.local                       # Environment varijable (nije u git-u)
```

---

## Design System

### Teme (dark/light mode)

Sajt ima **potpuni dark/light mode switcher**. Tema se čuva u `localStorage` i primenjuje se na `<html>` elementu kao `data-theme` atribut.

| CSS varijabla | Dark (default) | Light |
|---|---|---|
| `--bg` | `#0E0D0B` | `#F5F0E8` |
| `--bg-surface` | `#161410` | `#EDE6D8` |
| `--accent` | `#C9A96E` (zlatna) | `#7A8C68` (maslinasta) |
| `--accent-hover` | `#A68A56` | `#5E6E4E` |
| `--text` | `#F0EBE0` | `#1C1814` |
| `--text-muted` | `#C5C0BA` | `#5A4E40` |
| `--text-dim` | `#6B6560` | `#A8998A` |
| `--border` | `#2A2520` | `#D4C8B4` |
| `--border-mid` | `#3A3530` | `#C8BFB0` |
| `--input-bg` | `#161410` | `#EDE6D8` |

### Tipografija

- **Display font**: Playfair Display (serif) — naslovi, clamp(52px → 120px)
- **Body font**: Inter (sans-serif) — sve ostalo
- CSS klase: `.display-xl`, `.display-lg`, `.display-md`, `.label`, `.body-lg`

### Spacing

- Sekcije: `clamp(80px, 10vw, 160px)` vertikalno
- Container: `clamp(20px, 5vw, 80px)` horizontalno
- Klase: `.px-container`, `.py-section`

---

## Animacije

| Animacija | Gde | Tehnologija |
|---|---|---|
| Entrance reveal | Svaka sekcija pri skrolovanju | GSAP + ScrollTrigger |
| Hero tekst | Stagger po liniji pri loadu | GSAP timeline |
| Navbar pojava | Fade + slide-down pri loadu | GSAP |
| Count-up brojevi | StatsSection (127, 18+, 100%) | GSAP ScrollTrigger |
| Hover na slici | Scale 1.0 → 1.04, 0.6s | CSS transition |
| Smooth scroll | Ceo sajt | Lenis |
| Custom kursor | Kružnica prati miš, accent boja | GSAP |
| 3D logo | Scroll-parallax rotacija | Three.js + React Three Fiber |

---

## Sanity CMS

**Projekat ID**: `u6fowdo8`

### Schema: `project`

| Polje | Tip | Obavezno |
|---|---|---|
| `title` | string | da |
| `slug` | slug (auto iz title) | da |
| `category` | residential / commercial / interior / development | da |
| `year` | number | — |
| `location` | string | — |
| `description` | text | — |
| `coverImage` | image (hotspot) | da |
| `gallery` | array of images (sa alt + caption) | — |
| `featured` | boolean (prikazuje se na homepage) | — |
| `order` | number (redosled prikaza) | — |

### GROQ upiti

- `allProjectsQuery` — svi projekti, sortirani po `order`
- `featuredProjectsQuery` — samo `featured: true`, max 6
- `projectBySlugQuery` — jedan projekat po slug-u (sa galerijom)
- `allProjectSlugsQuery` — svi slug-ovi (za `generateStaticParams`)

### ISR (Incremental Static Regeneration)

Sanity fetch pozivi koriste `{ next: { revalidate: 60 } }` — sadržaj se automatski osvežava svakih 60 sekundi bez redeployment-a.

### Sanity Studio

Dostupno na `/studio` ruti unutar samog sajta.

---

## Kontakt forma

**Flow**: Korisnik popunjava formu → `POST /api/contact` → Resend API → email na `CONTACT_EMAIL`

**Validacija**: Zod schema na i frontend-u i backend-u (dupla zaštita)

**Polja**: Ime, Email, Telefon (opciono), Usluga (dropdown), Poruka

**Environment varijable potrebne**:
```
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=kontakt@royalconstruction.rs
```

---

## Stranice

| URL | Opis | Tip |
|---|---|---|
| `/` | Homepage sa svim sekcijama | Server Component |
| `/projects` | Grid svih projekata | Server Component |
| `/projects/[slug]` | Pojedinačni projekat + galerija | Server Component |
| `/contact` | Kontakt forma + info | Server Component + Client Form |
| `/studio` | Sanity CMS studio | Client |
| `/api/contact` | Email API endpoint | Route Handler |

---

## Environment varijable

Fajl `.env.local` (nije u git-u, mora se dodati na Vercel):

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=u6fowdo8
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=kontakt@royalconstruction.rs
```

---

## Git repozitorijum

**GitHub**: https://github.com/andrejazubac/royal-website

**Grane**:
- `main` — produkcija (deployuje se na Vercel)
- `light-natural-palette` — mergovan u main (ovde je implementiran dark/light sistem)

---

## Šta je uradjeno (hronološki)

1. **Inicijalni setup** — Next.js 16, TypeScript, Tailwind v4, ESLint
2. **Design system** — CSS varijable, tipografija, spacing klase u `globals.css`
3. **Layout komponente** — NavBar (fixed, scroll-solid), Footer, CustomCursor, Lenis smooth scroll
4. **Homepage sekcije** — Hero, Identity, Services, Stats (count-up), Process, Work, Testimonials, CTA
5. **3D logo sekcija** — Three.js canvas sa parallax rotacijom pri skrolovanju
6. **Sanity CMS setup** — CLI config, schema za `project`, embedded Studio na `/studio`
7. **Projekti stranice** — `/projects` grid i `/projects/[slug]` sa lightbox galerijom
8. **Kontakt forma** — React Hook Form + Zod validacija, Resend email API
9. **Konverzija slika** — 55 HEIC slika konvertovano u JPG (`heic-convert`)
10. **GitHub push** — repozitorijum `andrejazubac/royal-website`
11. **Logo optimizacija** — veličina i pozicioniranje loga u NavBar-u i Footer-u
12. **Mobile responsiveness** — fix za HTML width, label overlap, portrait mode
13. **Dark/Light mode** — ThemeProvider, CSS custom properties za oba tema, toggle u NavBar-u
14. **Tema primena** — svi komponenti refaktorisani da koriste `var(--accent)`, `var(--text)` itd.
15. **Custom cursor** — vidljivost poboljšana, accent boja, 1.5px border

---

## Šta još treba uraditi

- [ ] Dodati pravu URL domenu na Resend (trenutno `onboarding@resend.dev`)
- [ ] Zameniti placeholder kontakt podatke (email, telefon)
- [ ] Deploy na Vercel (dodati environment varijable)
- [ ] Uneti projekte u Sanity CMS
- [ ] Zameniti Unsplash placeholder slike sa pravim fotografijama projekata
- [ ] Hero background slika (`[HERO_IMAGE]` placeholder)
