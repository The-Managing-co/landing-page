# Product Requirements Document (PRD)

## 1. Overview

**Project Name:** The Managing Co. Landing Page (`site`)  
**Type:** Digital Agency Marketing Website & Coming Soon Experience  
**Services:** Web Development, AI Development, Mobile App Development, SEO Services

**Primary Goal:**  
Present **The Managing Co.** with a modern, responsive, high-contrast marketing site that showcases services, capabilities, client proof, pricing, and drives demo/project inquiries.

---

## 2. Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Main agency landing page (`src/app/page.tsx`) |
| `/coming-soon` | Pre-launch countdown page targeting `01 January 2027` (`src/app/coming-soon/page.tsx`) |

---

## 3. Page Sections (Landing Page `/`)

1. **Navbar (`Navbar.tsx`):** Brand logo (auto-switches light/dark), navigation links, Light/Dark mode toggle, `Our Work` link, and `Book a demo` CTA.
2. **Hero (`Hero.tsx`):** Announcement marquee, headline, primary CTA (`Get started`), rating strip, 3-card showcase (editorial portrait, agent workflow preview, client quote), and animated 3D pixelated `MatrixGlobe` horizon.
3. **About (`About.tsx`):** Partner logos, agency overview headline, metric cards, and `/01`–`/03` capability highlights.
4. **Products (`Products.tsx`):** Interactive tabbed capability walkthrough.
5. **Services (`Services.tsx`):** 2×2 service cards grid.
6. **Work (`Work.tsx`):** Filterable/searchable project showcase cards.
7. **Testimonials (`Testimonials.tsx`):** Client feedback grid.
8. **Pricing (`Planes.tsx`):** Plan options with billing toggle.
9. **Contact (`ContactUs.tsx`):** Lead inquiry form (`#contact`) and call-booking links.
10. **Research & Footer (`Research.tsx`, `Footer.tsx`):** Stories/insights and site footer navigation.

---

## 4. Core Requirements

- **Theme Parity:** Full Light Mode and Dark Mode across all sections using the brand palette.
- **Grid Alignment:** Consistent container width (`max-w-6xl`), clean column alignment, and balanced spacing across all breakpoints (`320px` to `1440px+`).
- **Smooth Motion:** Subtle entrance and scroll animations (GSAP + AOS) with `prefers-reduced-motion` support.
- **Brand Consistency:** Replace legacy placeholder copy (`ProHub`, `Logoipsum`) in lower sections with **The Managing Co.** branding.
- **Performance:** Fast static Next.js build with zero TypeScript or ESLint errors.
