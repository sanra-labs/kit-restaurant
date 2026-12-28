# Task 01 – Menu

Add `src/components/sections/Menu.tsx` (id `menu`) after Combo in `src/app/page.tsx`. This is the most important section of the site: it must read like a well-set printed menu, not a grid of cards.

- Data: `menu` in `site.ts` – 4 groups (Coffee, Not coffee, Bakes, Small plates). Each item has name, price in rupees and `diet: "veg" | "egg"`
- Layout: two columns of groups from 768 px, one column below. Each item is one row: diet mark, name, price aligned right. No photos
- Use `DietMark` for the veg / egg mark, with its meaning as text for screen readers, and a short key above the menu
- Filter: three buttons – All, Veg only, With egg – as a `role="group"` with `aria-pressed`. Only the filter and list are a client component
- A group with no matching items disappears. Announce the number of items shown with `aria-live="polite"`
- Without JavaScript the full menu must still show
- Under Coffee and Bakes, show the line: "Part of the ₹249 combo, weekdays 3 to 6 pm"
- Add `Menu` structured data to the existing JSON-LD graph in `page.tsx`

**Done when:** filter works by keyboard, buttons are at least 44 px high, long names wrap without touching the price at 360 px, and prices line up at 1280 px.

**Rules:** Read `AGENTS.md` first and follow it exactly. Use only the data already in `src/content/site.ts`; if something is missing, add it there, never in a component. Run `npm run build` and `npm run lint` (both must pass with no warnings). Commit on the branch named in `docs/tasks/README.md`. Do not push to `main`.
