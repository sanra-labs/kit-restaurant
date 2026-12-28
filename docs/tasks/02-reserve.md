# Task 02 – Reserve a table

Add `src/components/sections/Reserve.tsx` (id `reserve`) and `src/components/ReserveForm.tsx`, after the Menu section. Task 03 will go between them.

- Two columns from 1024 px: left = heading, short text and the WhatsApp demo button (reuse `DemoNote`); right = form. Stacked on mobile
- Fields: name; phone (10-digit Indian mobile, allow spaces and +91); date (today to 30 days ahead); time (30-minute slots, 8:00 am to 8:00 pm); guests (1–8, minus and plus buttons around a number input); seating (No preference / Window / Long table / Outside); note (optional, 200 characters)
- Use the date and time in India (`Asia/Kolkata`), whatever the visitor's own time zone. If the date is today, hide slots that have passed. If none are left, say "No more tables today – please pick another day"
- If date and time fall in the combo window (weekdays, 3 to 6 pm), show: "Good choice – the ₹249 combo is on then"
- Errors sit next to the field, with `aria-invalid` and `aria-describedby`. On submit with errors, move focus to the first one
- No backend: wait 600 ms, then show a confirmation with a summary and "This is a demo – no table has been booked." Move focus to the confirmation heading. Do not log or store personal data. Leave a TODO where a real form service would connect
- No current date in server components: work it out in the client component after mount

**Done when:** it can be completed with the keyboard only, all error, empty and success states look right at 360 px, and nothing shifts when errors appear beyond the space of the message.

**Rules:** Read `AGENTS.md` first and follow it exactly. Use only the data already in `src/content/site.ts`; if something is missing, add it there, never in a component. Run `npm run build` and `npm run lint` (both must pass with no warnings). Commit on the branch named in `docs/tasks/README.md`. Do not push to `main`.
