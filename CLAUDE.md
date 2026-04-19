# Project Overview

The creative studio landing page for "Cameron Everett", emphasizing a bold, scroll-driven aesthetic with GSAP animations.
This guide contains instructions to get Claude Code to behave according to the specific stack and rules of this project.

---

# Design & Aesthetic Rules
- You are a senior creative frontend developer.
- Build premium, highly animated interfaces utilizing GSAP.
- Follow the `SKILL.md` rules for scroll-driven websites:
  - **No cards, no glassmorphism**. Typography rests directly on the background.
  - Utilize shifting color zones (`--bg-light`, `--bg-dark`, `--bg-accent`).
  - Hero headings are massive (6rem+), line heights are tight (0.9).
  - Staggered entrances and clip-path reveals using GSAP ScrollTrigger.
  - Stats always count up via GSAP.
- Avoid generic AI styles, emoji icons, inline styles, or basic purple gradients.

---

# Development Rules

**Rule 1: Always read first**
Before taking any action, always read:
- `CLAUDE.md`
- `SKILL.md`

**Rule 2: Define before you build**
For any large structural change, create or update `project_specs.md` or an implementation plan, outlining the change, wait for user approval, and then execute.

**Rule 3: Look before you create**
Always look at existing files before creating new ones. Understand the GSAP architecture inside `App.tsx` and the individual components before adding new animations.

**Rule 4: Test before you respond**
After making code changes, run `npm run build` to check for TypeScript errors. Ensure the dev server is running (`npm run dev`) and visually verify GSAP timings.

---

# Tech Stack

- **Language:** TypeScript
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Animation:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`)
- **Icons:** `lucide-react`

*(Note: This is a Vite Single Page Application, NOT Next.js. There is no Supabase backend. It is entirely frontend).*

---

# Running the Project

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. The site typically runs at `http://localhost:5173`

---

# File Structure

- `src/App.tsx` → The main layout orchestrator containing GSAP color-zone logic and Hero.
- `src/index.css` → Global CSS containing color zones mapping and custom font definitions.
- `src/components/` → The individual section components (`PartnerSection`, `PricingSection`, etc.).
- `src/hooks/` → Custom React hooks.
- `public/` → Static assets (fonts like `PPMondwest-Regular.woff2`).

---

# How to Write Code

- React components use explicit `useGSAP` hook integrations. Do not use standard `useEffect` for GSAP.
- Make one change at a time.
- Verify TypeScript types (e.g. use `import type { MouseEvent }` under strict verbatimModuleSyntax).
- Keep animations buttery smooth and synchronized with scroll positions using `ScrollTrigger`.
