# Project Architecture

## 1. Tech Stack

- **Framework:** Next.js `16.5.1` (App Router + Turbopack)
- **UI Library:** React `19.3.0`, TypeScript `5`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`), `tw-animate-css`, `shadcn`
- **Animations:** `gsap` (`^3.15.0`), `aos` (`^2.3.4`)
- **Icons:** `lucide-react`

---

## 2. Folder Structure

```text
landing-page/
├── docs/                        # Project documentation (PRD, design, architecture, rules, tasks, memory)
├── public/                      # Static assets (logo.svg, logo-black.svg, icon.svg, hero-portrait.jpg)
└── src/
    ├── app/
    │   ├── layout.tsx           # Root HTML, Geist fonts, metadata, AosInit wrapper
    │   ├── globals.css          # Tailwind v4 imports, CSS variables, @custom-variant dark
    │   ├── page.tsx             # Home landing page composing landing sections
    │   └── coming-soon/
    │       └── page.tsx         # Pre-launch countdown route
    └── components/
        ├── landing/             # Page-level sections (Navbar, Hero, About, ..., Footer, Commingsoon)
        ├── ui/                  # Reusable UI primitives (ActionButton, AgentPreviewCard, HorizonArc, MatrixGlobe, etc.)
        └── wrapper/
            └── AosInit.tsx      # Client-only AOS initialization
```

---

## 3. Configuration (`next.config.ts`)

- `cacheComponents: true`
- `partialPrefetching: true`
- `experimental.agentFeedback: true`
- `turbopack.rules` configured for `*.css` with `@tailwindcss/turbopack`.

---

## 4. Key Architectural Patterns

- **Server vs Client Boundary:** `layout.tsx`, `page.tsx`, and `coming-soon/page.tsx` stay Server Components. Interactive sections/widgets (`Navbar`, `Hero`, `ThemeToggle`, `MatrixGlobe`, `AosInit`) opt into `'use client'`.
- **Reusable UI Layer (`src/components/ui/`):** Keep visual widgets, buttons, backdrops, and cards small and isolated from section layout orchestration.
- **Theme State:** `ThemeToggle` reads/writes `localStorage.theme` and toggles `.dark` on `document.documentElement`. Canvas components (`MatrixGlobe.tsx`) observe `.dark` class mutations via `MutationObserver`.
