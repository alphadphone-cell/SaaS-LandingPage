# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies. Contains a world-class SaaS landing page ("Flowkit") for a digital templates store.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Flowkit Landing Page (`artifacts/templates-store`)

### Tech Stack
- React + Vite + Tailwind v4 + framer-motion + wouter + next-themes
- `@react-three/fiber` v9 + `@react-three/drei` v10 + `three` v0.170 (React 19 compatible)
- Custom cursor, dark/light mode toggle

### Color System
- `--primary`: electric violet `262 83% 58%`
- `--secondary`: warm amber `38 92% 50%`
- Dark mode background: `240 20% 5%`

### Key Files
- `src/pages/LandingPage.tsx` — root page, composes all sections
- `src/components/landing/Hero.tsx` — hero with 3D scene + video BG + dashboard mockup
- `src/components/landing/ScrollScene3D.tsx` — R3F 3D scroll scene (floating shapes, particles, rings, distortion orb). WebGL-detected at runtime; falls back to CSS aurora if unavailable (e.g., Replit sandbox)
- `src/components/landing/VideoBackground.tsx` — reusable MP4 overlay component
- `src/components/landing/CTA.tsx` — CTA section with AI-generated video background
- `src/index.css` — Google Fonts import MUST be the very first line (before `@import "tailwindcss"`)

### AI-Generated Videos (in `public/videos/`)
- `hero_bg_tunnel.mp4` — tunnel flythrough for hero
- `section_bg_glass.mp4` — glass abstract for CTA section
- `3d_wireframe_bg.mp4` — wireframe 3D for hero 3D scene overlay

### 3D Scene Architecture
- `ScrollScene3D` detects WebGL before mounting Canvas (avoids Vite overlay in sandbox)
- Falls back to animated CSS aurora blobs when WebGL unavailable
- Scroll progress tracked via `scrollProgress` ref (updated on scroll event in Hero)
- Camera dollies forward as user scrolls; shapes fade/drift with parallax

### CSS Patterns
- `.text-gradient` — violet → amber gradient text
- `.glass-panel` — glassmorphism card
- `.glow-effect` — box-shadow glow on hover
- `.hero-glow` — radial violet light bloom
- `.noise-overlay` — SVG noise grain texture
- `.animate-blob` — slow-drifting circular glow blob
- `.cta-border` — animated gradient border on CTA card
