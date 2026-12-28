# Task 03 – The space

Add `src/components/sections/Space.tsx` (id `space`) and `src/components/SpaceGallery.tsx`, between Menu and Reserve.

- Data: `space` in `site.ts` – 4 photos with `src`, `alt`, `width`, `height` and a short caption
- Layout: one large photo and three smaller ones from 768 px; on mobile, a single column. No carousel
- Each photo is a button that opens a native `<dialog>` with the large photo, caption, Previous, Next and Close. Arrow keys and Escape work, and focus returns to the photo that opened it
- `next/image` with explicit sizes and lazy loading. The site is a static export, so images are already sized as WebP
- If a photo file does not exist yet, use a plain `sun-soft` placeholder of the same shape. Do not fetch stock photos
- Show "Photos are AI-generated" under the gallery

**Done when:** layout shift is 0, the dialog works with keyboard and touch, and only the gallery is a client component.

**Rules:** Read `AGENTS.md` first and follow it exactly. Use only the data already in `src/content/site.ts`; if something is missing, add it there, never in a component. Run `npm run build` and `npm run lint` (both must pass with no warnings). Commit on the branch named in `docs/tasks/README.md`. Do not push to `main`.
