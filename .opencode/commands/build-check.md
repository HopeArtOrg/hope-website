---
description: Run production build, fix any errors, and keep build hygiene
agent: build
---

Run `pnpm build` only when a structural or routing change requires verification. If there are errors, fix them, then run `pnpm build` again to confirm. Remember this is a static site for GitHub Pages with no SSR features allowed. Delete the generated `dist/` folder immediately after verification and report the commands run with their actual results.
