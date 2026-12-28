# Task queue – kit-restaurant

Start only after the base build is merged to `main`.

Do all tasks in order on **one branch: `feat/sections`**, one commit per task (`feat: <section>`). Claude reviews the branch and opens the pull request. Aditya merges.

1. `01-menu.md`
2. `02-reserve.md`
3. `03-space.md`
4. `04-faq.md`
5. `05-visit.md`

## Prompt to paste into Codex
> Read AGENTS.md and docs/tasks/README.md. Create the branch feat/sections from the latest main. Do tasks 01 to 05 in order, one commit each. After each task, run npm run build and npm run lint and fix every error and warning before you go on. Do not change files outside the task, do not add dependencies, and do not push to main. When you finish, push the branch and list anything you were unsure about.

## Already in the base build (do not rebuild)
Header, Hero, ComboClock, Combo, Footer, MobileBar, DemoNote dialog, `SectionHeading`, `Button` / `buttonClass`, `Icon`, `DietMark`, `LogoMark`, design tokens, fonts, and all data in `src/content/site.ts` (`site`, `combo`, `menu`, `reserve`, `space`, `faqs`, `allergyNote`, `visit`, `demoNotes`), plus Indian time helpers in `src/lib/combo.ts`.
