---
name: hope-website
description: Primary skill for the Hope website repository. Covers the project overview, Zen design language, conventions, commands, and the installed skill catalog.
---

# Hope Website

Primary skill for the Hope:Re landing, download, blog, and guide site.

## When to Use

Load this skill for Hope website features, fixes, reviews, or repository work. Pair it with the role skills listed in [AGENT_DIRECTORY.md](AGENT_DIRECTORY.md) and the canonical rules in [AGENTS.md](AGENTS.md).

## Project Overview

The site presents Hope:Re, the open-source tool that protects artwork from unauthorized generative AI training through invisible adversarial perturbations.

- Framework: Astro ^7.1.3 static output for GitHub Pages, `@astrojs/svelte`, `@astrojs/mdx`, `@astrojs/rss`, `astro-icon`
- UI: Svelte 5 runes, `bits-ui`, `tailwind-variants`, `@iconify/svelte`
- Styling: UnoCSS ^66.7.5 with `presetWind4`, `presetShadcn` zen theme, `presetWebFonts`, `transformerCompileClass`
- Animation: GSAP ^3.15.0 with ScrollTrigger
- OG images: `takumi-js` ^2.5.0
- Hosting: static GitHub Pages only, no SSR
- i18n: Astro built-in routing, default locale `vn`, locales `en` and `vn`
- Design: minimalistic artistic Japanese Zen-like system design

## Design Language

The zen palette is defined in `uno.config.ts` through `presetShadcn`. Use semantic tokens instead of raw colors.

Light and dark modes expose:

- Backgrounds: `bg-background`, `bg-card`, `bg-popover`
- Text: `text-foreground`, `text-muted-foreground`, `text-primary-foreground`
- Actions: `bg-primary`, `bg-secondary`, `bg-accent`, `bg-destructive`
- Borders and focus: `border-border`, `border-input`, `ring-ring`
- Sidebar tokens: `bg-sidebar`, `text-sidebar-foreground`, and related sidebar tokens

Visual notes:

- Keep layouts responsive for mobile and desktop.
- Use GSAP for scroll reveals, tilt, and motion effects, with cleanup and reduced-motion support.
- Use `:uno: ` class prefixes in `.astro` and `.svelte` class attributes so `transformerCompileClass` can process them.
- Use atomic UnoCSS classes inline. Avoid raw CSS utility files and never set `font-family` in raw CSS.

### Fonts

Fonts load through `presetWebFonts` in `uno.config.ts`:

| Class          | Family           | Usage                                               |
| -------------- | ---------------- | --------------------------------------------------- |
| `font-primary` | Be Vietnam Pro   | Primary and body font, applied on `body` in layouts |
| `font-mono`    | JetBrains Mono   | Code, pre, inline code, and code blocks             |
| `font-notojp`  | Noto Serif JP    | Japanese and artistic touches                       |
| `font-outline` | Londrina Outline | Decorative display accents                          |

Do not import fonts manually with link tags.

## Key Commands

```bash
pnpm install       # install dependencies with pnpm
pnpm dev           # Astro dev server on port 3000
pnpm lint          # repository lint gate
pnpm format        # auto-fix lint and formatting
pnpm test          # run the Vitest test suite
pnpm build         # production static build to dist/, delete dist/ after verification
pnpm preview       # preview the production build
```

Before implementing any feature or behavior change, write the failing test first and confirm it fails for the expected reason. Vitest runs pure Node.js tests through `pnpm test` in `.github/workflows/test.yml`. Lefthook runs `pnpm lint` and `pnpm format:check` on pre-commit, and `.github/workflows/lint.yml` runs `pnpm lint`, `pnpm format:check`, and `pnpm check` on pull requests to `main`.

## Conventions

- No comments in code and no emojis in first-party files.
- Write the failing test first before implementing any feature or behavior change.
- Prefer functional and procedural patterns over OOP.
- Use `type`, never `interface`; use `import type` for type-only imports.
- Svelte 5 runes only; render children with `{@render children?.()}`.
- Icons via `@iconify/svelte` with `<Icon icon="lucide:icon-name" />`; never `@lucide/svelte`.
- kebab-case filenames for code files, PascalCase types, camelCase values.
- All user-facing text updates both `src/i18n/en.json` and `src/i18n/vn.json`; `vn.json` uses direct UTF-8 characters.
- Conventional commits: `<type>(<scope>): <subject>`.
- Graphify is the first context source before reading code and updates after edits.

## Project Structure

```
src/
  components/        # Astro and Svelte components, including ui/
  contents/          # en and vn MDX blog and guide content
  i18n/              # en.json, vn.json, ui.ts, utils.ts
  layouts/           # Astro layouts
  lib/               # shared utilities, constants, animation helpers
  pages/             # file-based routes, OG, RSS, sitemap
  stores/            # Svelte rune stores
  styles/            # global prose, shiki, katex, mermaid styles
  content.config.ts  # Astro content collections
plugins/             # remark plugins
public/              # static assets
.agents/             # shared agents, rules, workflows, skills
.codex/              # Codex agents, workflow, config
.claude/             # Claude Code agents, instructions, hooks
.opencode/           # OpenCode agents and commands
```

## Skill Catalog

Skills are installed under `.agents/skills/` and shared sources are pinned in `skills-lock.json`.

### Workflow

| Skill                                 | Use for                                                    |
| ------------------------------------- | ---------------------------------------------------------- |
| `planning-and-task-breakdown`         | Ordered slices, scope, and acceptance criteria             |
| `test-driven-development`             | Failing test first, then implementation                    |
| `incremental-implementation`          | Thin, verifiable changes                                   |
| `code-review-and-quality`             | Multi-axis review before merge                             |
| `debugging-and-error-recovery`        | Root-cause debugging and minimal fixes                     |
| `git-workflow-and-versioning`         | Branches, commits, pull requests, and releases             |
| `documentation-and-adrs`              | Decisions, docs, and drift checks                          |
| `security-and-hardening`              | Untrusted input, dependencies, and supply chain            |
| `codebase-design`                     | Deep-module vocabulary and interface design                |
| `improve-codebase-architecture`       | Deepening and architecture review                          |
| `untangle-codebase`                   | Whole-codebase refactor planning                           |
| `grill-me`                            | Stress-test a plan before implementation                   |
| `grilling`                            | Relentless interview for a plan, decision, or idea         |
| `domain-modeling`                     | Build and sharpen domain vocabulary, glossaries, and ADRs  |
| `thermo-nuclear-code-quality-review`  | Maximum-rigor quality review                               |
| `performance-optimization`            | Frontend, backend, query, and load-time performance work   |
| `constraint-driven-development`       | Written quality contract and regression bar checks         |
| `api-and-interface-design`            | Stable API, module boundary, and public interface design   |
| `deprecation-and-migration`           | Removing or sunsetting old APIs, systems, and schemas      |
| `shipping-and-launch`                 | Pre-launch checklist, rollout, monitoring, and rollback    |
| `observability-and-instrumentation`   | Logs, metrics, traces, and production evidence             |
| `browser-testing-with-devtools`       | Real-browser testing, DOM inspection, and console checks   |
| `code-simplification`                 | Behavior-preserving simplification and readability cleanup |
| `pragmatic-functional-programming`    | Practical FP without academic overhead                     |
| `functional-programming-fundamentals` | Pure functions, composition, currying                      |
| `install-anti-slop`                   | Anti-slop Oxlint plugin installation and updates           |
| `find-skills`                         | Discover a skill for a missing capability                  |
| `context7`                            | Current library docs via Context7                          |

### Frontend

| Skill                              | Use for                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `svelte5-best-practices`           | Runes, snippets, and modern Svelte 5 patterns                           |
| `svelte-code-writer`               | Svelte documentation lookup and analysis                                |
| `typescript-expert`                | TypeScript types and compile diagnostics                                |
| `typescript-best-practices`        | Practical TypeScript patterns                                           |
| `typescript-advanced-types`        | Generics, conditional, mapped, and utility types                        |
| `principle-type-system-discipline` | Illegal states unrepresentable, branded primitives, exhaustive variants |
| `principle-boundary-discipline`    | Concentrate parsing and guards at system boundaries                     |
| `unocss-styling`                   | UnoCSS, Wind4, zen theme tokens, and `:uno:` prefixing                  |
| `gsap-animations`                  | Minimalist Zen animations with GSAP and ScrollTrigger                   |
| `fix-shadcn`                       | Post-install fixes for shadcn-svelte components                         |
| `ui-ux-pro-max`                    | Styles, palettes, typography, and UX guidelines                         |
| `frontend-design`                  | Distinctive interface design and typography                             |
| `chrome-devtools`                  | Browser automation and debugging                                        |
| `essay`                            | Blog, guide, and markdown writing pipeline                              |

### Orchestration

| Skill           | Use for                                        |
| --------------- | ---------------------------------------------- |
| `orca-cli`      | Worktrees, terminals, handoffs, and Orca state |
| `orchestration` | Orca workers, supervision, and task dispatch   |

### Release and Modes

| Skill                | Use for                                        |
| -------------------- | ---------------------------------------------- |
| `nix-best-practices` | Flakes, overlays, and Nix development shells   |
| `github-actions`     | CI workflows and artifact handling             |
| `github-workflow`    | Lint, format, commit, and push workflow        |
| `ponytail`           | Smallest working solution and minimal code     |
| `caveman`            | Compressed output with full technical accuracy |
| `powershell-windows` | PowerShell Windows shell and command patterns  |

See [AGENT_DIRECTORY.md](AGENT_DIRECTORY.md) for role coverage.
