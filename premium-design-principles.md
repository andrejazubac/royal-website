# Premium Website Design Principles

## 1. Core Rules

- No default SaaS layout
- Strong hero concept, not just title + button
- Huge typography contrast
- Editorial spacing
- Asymmetric sections
- Dark/light luxury palette
- Subtle motion, never cheap animations
- Every section must have a purpose
- Use real conversion structure: hero, proof, services, process, work, CTA
- Avoid generic gradients, emoji icons, stock card grids
- Make it feel like Awwwards / Obys / luxury architecture studio

---

## 2. Deconstruction Prompt

Use this before any design work. Give AI a reference site and run this:

```
Analyze this reference website like a creative director.

Break it down into:
1. Layout structure
2. Typography hierarchy
3. Spacing system
4. Visual rhythm
5. Motion/interactions
6. Color palette
7. Section order
8. Why it feels premium
9. What should NOT be copied directly
10. How to adapt this style for [CLIENT INDUSTRY]

Do not write code yet.
Create a design blueprint.
```

---

## 3. Premium Brief Prompt

```
You are a senior creative director and frontend architect.

Create a premium landing page concept for:
Business: [CLIENT NAME]
Audience: [TARGET AUDIENCE]
Goal: [GOAL]

Style references:
- Awwwards editorial websites
- Obys Agency style
- Zera Studio premium motion
- Luxury architecture / construction studios

Output:
1. Big idea / concept
2. Site sections
3. Copy for each section
4. Visual direction
5. Motion direction
6. Component list
7. Assets needed
8. Conversion strategy

Avoid generic startup templates.
Avoid default Tailwind card grids.
```

---

## 4. Build Prompt (Claude Code / Codex)

```
Build this as a premium production-ready website.

Tech:
- Next.js
- TypeScript
- Tailwind
- Framer Motion
- GSAP only if needed
- Responsive mobile-first
- Clean component architecture

Design rules:
- Editorial layout
- Luxury spacing
- Large typography
- Smooth scroll-based reveals
- Subtle hover interactions
- Premium image treatment
- No generic cards
- No default shadcn look
- No colorful SaaS gradients
- No template feeling

Before coding:
1. Create design system tokens
2. Define typography scale
3. Define spacing scale
4. Define animation rules
5. Then implement components
```

---

## 5. Design Review Prompt

Run this after every AI build. Never accept the first output.

```
Act as an Awwwards-level design critic.

Review this website brutally.

Score from 1-10:
- Premium feel
- Typography
- Layout originality
- Spacing
- Motion
- Conversion clarity
- Mobile design
- Visual hierarchy

List:
1. What feels generic
2. What feels cheap
3. What sections should be redesigned
4. What would make this feel like a $5k-$20k website
5. Rewrite the weak parts
6. Then apply improvements
```

---

## 6. What Makes the Real Difference

### Concept
Not "we build houses" — but "Royal builds spaces that look like inheritance."

### Typography Hierarchy
Big headline, minimal text, generous empty space.

### Unequal Sections
Some sections enormous, some narrow, some horizontal, some editorial magazine-style.

### Calm Motion
Fade, mask reveal, parallax, clip-path, magnetic buttons — not random animations.

### Copy Sounds Expensive
- Wrong: "Quality and affordable"
- Right: "Precision-built interiors and architectural spaces for clients who expect permanence."

---

## 7. Full Production Workflow

```
Client brief
  → Reference analysis (Deconstruction Prompt)
  → Creative direction (Premium Brief Prompt)
  → Copywriting
  → Design system
  → AI build (Build Prompt)
  → Design critique (Review Prompt)
  → Manual polish
  → Deploy
```

---

## 8. Reference Sites

| Site | Why it's premium |
|------|-----------------|
| oryzo.ai | WebGL 3D canvas, pure black, Lusion-level craft |
| springs.estate | Warm palette, Barba.js transitions, custom preloader |
| obys.agency | Editorial layout, raw typography, asymmetry |
| awwwards.com/sites | Curated top 1% of web design |
| godly.website | Dark luxury collection |
| siteinspire.com | Minimal and editorial references |

---

## 9. Forbidden Patterns

- shadcn default card grids
- Colorful SaaS gradient headers
- Hero with centered title + two buttons + mockup image
- "Our Services" section with 3 or 6 icon cards
- Testimonials with star ratings and avatar circles
- Footer with 4 equal columns
- Generic sans-serif at 16px body, blue CTA buttons
- Animations that bounce, spin, or pulse
