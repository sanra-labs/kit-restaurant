# Project rules – Sunny Bun (kit-restaurant)

Concept café website by Sanra Labs, built as a portfolio piece. Every name, price, number and address is fictional.

## Stack
- Next.js 16 (App Router, `src/`), React 19, TypeScript, Tailwind CSS v4 (tokens in `src/app/globals.css` under `@theme`). This Next.js version has breaking changes: read the relevant guide in `node_modules/next/dist/docs/` before using an API you are unsure about
- Static export (`output: "export"`): no server actions, route handlers with dynamic data, or middleware
- Fonts are self-hosted in `src/app/fonts/` – do not add Google Fonts
- No UI, icon, date or animation libraries. Icons go in `src/components/ui/Icon.tsx`

## Conventions
- One section per file in `src/components/sections/<Name>.tsx`, named export, added to `src/app/page.tsx` in order
- All copy and data live in `src/content/site.ts`. Components read from it
- Use design tokens only: `sun`, `sun-soft`, `ink`, `ink-soft`, `muted`, `line`, `tomato`, `paper`, `bun`, `glaze`, `font-display`. No hex values in components
- Never put `tomato` text on `sun` (contrast 3.8:1). `muted` text is for white and `sun-soft` only
- Look: big type, flat colour blocks, the menu is the star. No glass effects, gradients, floating shapes or grids of icon cards. No small uppercase label above every heading
- Reuse `Button` / `buttonClass`, `SectionHeading`, `Photo`, `SunFrame`, `DietMark`, `LogoMark` and `DemoNote`
- Layout: `mx-auto max-w-6xl px-4 sm:px-6`, section padding `py-16 md:py-24`
- Server components by default; add `"use client"` only for interactivity, and keep client components small
- Dates and times are in Indian time. Use `src/lib/combo.ts`; read the current time only in client components, after the page loads
- Accessibility: one `h1` (Hero), sections use `aria-labelledby`, touch targets at least 44 px, visible focus, respect `prefers-reduced-motion`
- On phones a fixed bar covers the bottom 64 px: check nothing important hides behind it
- Images: use `Photo` with data from `photos` in `site.ts`. Each photo needs four files in `public/images`: `name-480`, `-640`, `-960` and `-1600.webp` (see `src/lib/image-loader.ts`). AI-generated or licensed only
- Format with `npx prettier@3 --print-width 100 --write "src/**/*.{ts,tsx}"`

## Honesty rules
- Never add real business names, phone numbers, addresses, reviews, ratings, awards or customer numbers
- WhatsApp and directions buttons open `DemoNote`, never a real chat or map
- Any photo showing a person needs a visible "AI-generated · Sample" label
- Never use em dashes; use a spaced en dash ( – )

## Before finishing
- `npm run lint`, `npm test` and `npm run build` pass with no warnings
- Check 360, 768 and 1280 px widths and keyboard use
- Never push to `main`

## Page order
ConceptBar, Header, Hero, Combo, Menu (`#menu`), Day, Space (`#space`), Reserve (`#reserve`), Faq (`#faq`), Visit (`#visit`), Footer, MobileBar.
