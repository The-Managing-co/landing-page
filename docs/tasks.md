# Project Tasks

## Status Legend

- `[ ]` Not Started
- `[~]` In Progress
- `[x]` Completed
- `[!]` Blocked

---

## Phase 1 — Foundation & Setup

- [x] Next.js App Router + TypeScript + Tailwind CSS v4 setup
- [x] Configure `Geist` and `Geist_Mono` fonts in `layout.tsx` & `globals.css`
- [x] Install and configure GSAP and AOS (`AosInit.tsx`)
- [x] Upgrade Next.js & `eslint-config-next` to `16.5.1`

---

## Phase 2 — Navigation, Hero & Coming Soon

- [x] Build Light/Dark responsive `Navbar` with frosted glassmorphism & `ThemeToggle`
- [x] Create dual SVG logos (`logo-black.svg` for light, `logo.svg` for dark)
- [x] Build `Hero` section with `AnnouncementMarquee`, 3-card showcase, and brand palette
- [x] Add curved `HorizonArc` with rotating 3D pixelated `MatrixGlobe`
- [x] Build `/coming-soon` page (`Commingsoon.tsx`) with countdown to `01 January 2027`

---

## Phase 3 — Grid Alignment & Theme Parity

- [x] Add Light & Dark Mode support across all lower landing sections (`About`, `Products`, `Services`, `Work`, `Testimonials`, `Planes`, `ContactUs`, `Research`, `Footer`)
- [x] Align all lower section containers to unified `max-w-6xl`
- [x] Apply brand palette (`#0A0A0A`, `#292929`, `#414141`, `#E9CA32`, `#F0EDE4`) consistently across all sections
- [x] Replace legacy `ProHub`, `Hobbes`, and `Logoipsum` placeholders with **The Managing Co.** copy

---

## Phase 4 — Functionality & Polish

- [ ] Connect `ContactUs` form to an API route / email handler
- [x] Migrate lower-section `<img>` tags to `next/image` (with `images.remotePatterns` in `next.config.ts`)
- [ ] Add OpenGraph social preview images, `sitemap.ts`, and `robots.ts`
- [ ] Add FAQ / comparison sections if finalized from design references

---

## Phase 5 — Launch Readiness

- [ ] Cross-browser and mobile responsiveness check (`320px` – `1440px+`)
- [ ] Lighthouse performance & accessibility check
- [ ] Production deployment
