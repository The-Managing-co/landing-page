# Project Rules

## 1. Before Coding

- Check `docs/prd.md`, `docs/design.md`, and `docs/architecture.md` before making structural or UI changes.
- Keep edits focused on the requested files; avoid touching unrelated sections.
- Check `node_modules/next/dist/docs/` before modifying Next.js APIs or configuration.
- Preserve Next.js managed blocks in `AGENTS.md`.

---

## 2. Code Style & Components

- Write clean, readable TypeScript — avoid `any` and use explicit prop interfaces.
- Keep components small and single-purpose. Extract reusable primitives into `src/components/ui/`.
- Keep Server Components by default; add `'use client'` only where hooks, browser APIs, GSAP, or interactivity are needed.
- Always clean up `useEffect` side effects (`gsap.context().revert()`, `cancelAnimationFrame`, `clearInterval`, `removeEventListener`, `observer.disconnect()`).
- Do not call `setState` synchronously inside a `useEffect` body (fails `react-hooks/set-state-in-effect`); schedule via `requestAnimationFrame` or event callbacks when syncing client-only state.

---

## 3. Design & Theme Rules

- Stick to the brand palette (`#0A0A0A`, `#292929`, `#414141`, `#E9CA32`, `#F0EDE4`).
- Support both Light Mode and Dark Mode (`dark:*` classes) in every component you create or edit.
- Use `max-w-6xl` for grid alignment in new or refactored sections.
- Use `next/image` for new images with proper `alt`, `width`/`height` or `fill` + `sizes`.

---

## 4. Verification Before Finishing

Run all checks after code changes:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

- Zero TypeScript errors and zero ESLint errors required.
- Never commit `.env*` secrets or personal credentials.
