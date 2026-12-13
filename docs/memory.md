# Project Memory

## Project

**The Managing Co.** Landing Page (`site`)

## Last Updated

2026-12-12

## Current Focus

All landing page sections are aligned to `max-w-6xl` in dark-mode-only brand styling (light mode and navbar `ThemeToggle` removed); next step is backend lead form wiring and SEO/launch polish.

---

## Completed

- Upgraded Next.js and `eslint-config-next` from `16.4.4` to `16.5.1`.
- Configured `Geist` and `Geist_Mono` typography globally (`layout.tsx`, `globals.css`).
- Built `/coming-soon` countdown page targeting `01 January 2027` with pure-CSS golden planetary horizon.
- Built dark-mode `Navbar` and `Hero` with full-width playable `VideoShowcaseCard` film player and 3D pixelated `MatrixGlobe` inside `HorizonArc`.
- Unified all lower sections (`About`, `Products`, `Services`, `Work`, `Testimonials`, `Planes`, `ContactUs`, `Research`, `Footer`) to `max-w-6xl`, extracted shared `SectionHeader`, replaced all legacy `ProHub`/`Hobbes`/`Logoipsum` copy, removed Light Mode (`dark:` classes, `ThemeToggle`, `logo-black.svg`), and migrated remote images to `next/image`.

---

## Key Decisions

1. **5-Color Brand Palette:** Standardized on `#0A0A0A` (Deep Black), `#292929` (Graphite), `#414141` (Grey), `#E9CA32` (Yellow), and `#F0EDE4` (Ivory).
2. **Dark Mode Only:** Removed Light Mode styling, `ThemeToggle.tsx`, and `public/logo-black.svg`; the entire site uses Dark Mode and `public/logo.svg`.
3. **Animation Separation:** GSAP handles above-the-fold mount staggers (`Navbar`, `Hero`) and marquees; AOS (`src/components/wrapper/AosInit.tsx`) handles scroll reveals. Never place both on the same DOM element.
4. **Shared Grid & Header:** `SectionHeader.tsx` keeps numbered section indices (`01`–`08`) and typography consistent across every landing section on `max-w-6xl`.
5. **Image Optimization:** Configured `images.remotePatterns` (`images.unsplash.com`) in `next.config.ts` and replaced `<img>` elements across landing sections with `next/image`.

---

## Known Pending Items

- `ContactUs` currently updates client-side submitted state only (needs backend route/email provider integration).
- `Commingsoon.tsx` logo still uses `<img>` (pre-existing minor lint warning; leave or migrate if editing that file later).
