# Task 04 – FAQ

Add `src/components/sections/Faq.tsx` (id `faq`) after Reserve.

- Data: `faqs` in `site.ts` – 6 questions: Do I need to book? Is there Wi-Fi and a plug point? Do you have vegan options? Can I bring my dog? Do you take large groups? When is the combo on?
- Native `<details>` and `<summary>`, no JavaScript. A plus sign that turns into a minus
- Answers are one or two short sentences and must match the menu, hours and combo terms on the page. For allergies, say: "Please tell us before you order. Our kitchen uses nuts, milk, wheat and egg."
- Add `FAQPage` to the existing JSON-LD graph

**Done when:** rows are at least 44 px high, focus is visible, and it reads well at 360 px.

**Rules:** Read `AGENTS.md` first and follow it exactly. Use only the data already in `src/content/site.ts`; if something is missing, add it there, never in a component. Run `npm run build` and `npm run lint` (both must pass with no warnings). Commit on the branch named in `docs/tasks/README.md`. Do not push to `main`.
