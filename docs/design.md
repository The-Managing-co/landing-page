# Design System

## 1. Brand Color Palette

Always build UI surfaces, typography, and accents around these 5 core colors:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Deep Black** | `#0A0A0A` | Primary Dark Mode background, Light Mode primary text & buttons |
| **Graphite** | `#292929` | Dark Mode elevated cards, subtle spotlights, secondary dark surfaces |
| **Grey** | `#414141` | Borders, muted body text in Light Mode, subtle dividers |
| **Yellow** | `#E9CA32` | Primary Dark Mode CTAs, horizon rim glow, highlights, active indicators |
| **Ivory** | `#F0EDE4` | Light Mode warm surface tints, Dark Mode primary text |

> Avoid introducing off-palette bright blues, neons, or purples in new or refactored sections.

---

## 2. Light & Dark Mode

- Controlled via `.dark` class on `<html>` (configured in `src/app/globals.css` with `@custom-variant dark (&:is(.dark *));`).
- Managed by `ThemeToggle.tsx` (`localStorage` key: `"theme"`, defaults to Light Mode).
- **Logos:**
  - Light Mode uses `/public/logo-black.svg`
  - Dark Mode uses `/public/logo.svg`

---

## 3. Typography

- **Primary Font:** `Geist` (`--font-sans`) loaded via `next/font/google` in `src/app/layout.tsx`.
- **Mono Font:** `Geist_Mono` (`--font-mono`) for labels, badges, and numeric readouts.
- **Headings:** Tight tracking (`tracking-[-0.03em]`), clean hierarchy, concise 2-line display rhythm.

---

## 4. Layout & Grid Alignment

- **Target Master Container:** `max-w-6xl mx-auto px-4 sm:px-6` (currently used in `Navbar.tsx` and `Hero.tsx`; lower sections should align to `max-w-6xl` too).
- **Spacing & Radii:** Keep card grids aligned cleanly (`grid-cols-1 md:grid-cols-2 / md:grid-cols-3`), consistent `rounded-2xl` / `rounded-3xl` cards, and `1px` borders (`border-[#0A0A0A]/10 dark:border-white/10`).
- **Navbar Glassmorphism:** Transparent at top (`y <= 24px`); frosted glass (`backdrop-blur-xl backdrop-saturate-150`) when scrolled.

---

## 5. Motion Guidelines

- **GSAP:** Use for above-the-fold mount staggers (`Navbar`, `Hero`), continuous marquees (`AnnouncementMarquee`), and toggle micro-interactions (`ThemeToggle`). Always clean up via `gsap.context()`.
- **AOS:** Use for scroll-triggered below-the-fold reveals (`data-aos="fade-up"`), initialized once in `AosInit.tsx`.
- **Never attach GSAP opacity/transform animations and `data-aos` to the exact same DOM element**, as they conflict over inline styles.
- **Canvas (`MatrixGlobe.tsx`):** Respect `prefers-reduced-motion` and keep rendering lightweight (`dpr <= 2`).
