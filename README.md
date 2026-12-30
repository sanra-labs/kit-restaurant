# Sunny Bun – café website (concept)

A concept website for a fictional neighbourhood café, built by [Sanra Labs](https://sanralabs.com). The café, menu, prices and contact details are made up.

- Live combo status in Indian time
- Menu with veg and egg filter
- Reservation form with date, time and phone checks (demo only: nothing is sent or stored)
- Next.js static export, React, TypeScript and Tailwind CSS
- Mobile first, accessible, self-hosted fonts

## Run it
```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm test
npm run build   # static site in out/
```

Every merge to `main` runs the checks, then publishes to https://sunnybun.sanralabs.com with GitHub Pages.

All copy and data are in `src/content/site.ts`. Project rules are in `AGENTS.md`. Photos are AI-generated.

The code is public to view. No licence is granted for reuse. Fonts are under the SIL Open Font License (see `src/app/fonts/`).
