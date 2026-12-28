# Task 05 – Visit

Add `src/components/sections/Visit.tsx` (id `visit`) after the FAQ.

- Data: `visit` in `site.ts` – hours, sample address, phone and email placeholders
- Left: hours (every day, 8:00 am – 9:00 pm), combo hours, address "12 Sample Street, Your City", email hello@example.com. Right: a simple drawn SVG map with a pin that uses the rising-sun bun from the logo
- The map is decoration (`aria-hidden`): invented streets, no real place names, no map service, no embed
- Show "Sample address – this café is fictional" next to the address
- "Get directions" opens the `DemoNote` dialog, not a map site
- Dark section: `ink` background, white text, `sun` for the pin and one accent

**Done when:** text contrast passes WCAG AA, and the map keeps its shape at 360, 768 and 1280 px.

**Rules:** Read `AGENTS.md` first and follow it exactly. Use only the data already in `src/content/site.ts`; if something is missing, add it there, never in a component. Run `npm run build` and `npm run lint` (both must pass with no warnings). Commit on the branch named in `docs/tasks/README.md`. Do not push to `main`.
