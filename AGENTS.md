# Hope Website Agent Guide

Download site, development blog, and guides for the [Hope](https://github.com/HopeArtOrg/hope-re) application.

| Layer     | Stack                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------- |
| Framework | Astro ^7.1.3, `@astrojs/svelte`, `@astrojs/mdx`, `@astrojs/rss`, `astro-icon`                            |
| UI        | Svelte 5 runes, `bits-ui`, `tailwind-variants`, `@iconify/svelte`, `astro-icon`                          |
| Styling   | UnoCSS ^66.7.5 with `presetWind4`, `presetShadcn` zen theme, `presetWebFonts`, `transformerCompileClass` |
| Animation | GSAP ^3.15.0 with ScrollTrigger                                                                          |
| Media     | `takumi-js` ^2.5.0 OG image responses, Shiki code highlighting, KaTeX math, Mermaid                      |
| Hosting   | Static output for GitHub Pages only, no SSR                                                              |
| i18n      | Astro built-in routing, default locale `vn`, locales `en` and `vn`                                       |
| Design    | Minimalistic artistic Japanese Zen-like system design                                                    |

## Read Order

1. This file.
2. [AGENT_DIRECTORY.md](AGENT_DIRECTORY.md) for roles, ownership, handoffs, and required checks.
3. The document from the map below that covers the area you will change.
4. The skills named for your role and task in `.agents/skills/`.

## Documentation Map

| Document                                                       | Read it for                                                                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [AGENT_DIRECTORY.md](AGENT_DIRECTORY.md)                       | Agent roster, ownership boundaries, handoff contract, skill coverage, required checks, escalation |
| [SKILL.md](SKILL.md)                                           | Project overview, design language, commands, and installed skill catalog                          |
| [README.md](README.md)                                         | Public project overview and local development background                                          |
| [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md)             | Contribution workflow, commit format, and coding expectations                                     |
| [.github/COMMIT_CONVENTION.md](.github/COMMIT_CONVENTION.md)   | Angular commit message format and examples                                                        |
| [.codex/TEAM_WORKFLOW.md](.codex/TEAM_WORKFLOW.md)             | Codex phase procedure, handoff contract, graph rule, and required checks                          |
| [.claude/CLAUDE.md](.claude/CLAUDE.md)                         | Claude Code project pointer and Graphify hook summary                                             |
| [.agents/rules/project.md](.agents/rules/project.md)           | Always-on project rule for shared and Antigravity consumers                                       |
| [.agents/rules/testing.md](.agents/rules/testing.md)           | Always-on test-first gate                                                                         |
| [.agents/rules/graphify.md](.agents/rules/graphify.md)         | Always-on graph-first context rule                                                                |
| [.agents/rules/orca.md](.agents/rules/orca.md)                 | Always-on Orca orchestration rule                                                                 |
| [.agents/workflows/graphify.md](.agents/workflows/graphify.md) | Graphify workflow entry point                                                                     |
| `skills-lock.json`                                             | Pinned skill sources and versions for skills under `.agents/skills/`                              |

## Non-Negotiable Rules

- No comments in code, including inline, block, and JSDoc. No emojis in first-party files: code, markdown, commits, toasts, and logs. Vendored skill text under `.agents/skills/` may keep upstream glyphs and examples.
- Prefer functional and procedural patterns over OOP. Keep components small and focused.
- kebab-case filenames for `.ts`, `.svelte`, `.js`, `.mjs`, and `.css`, except `.md`, `.yml`, and `.json`.
- TypeScript strict mode extends `astro/tsconfigs/strict` with `verbatimModuleSyntax`. Use `type`, never `interface`. Use `import type` for type-only imports and separate it from value imports with a blank line. Sort imports with type imports first.
- Use path aliases `@/lib/*`, `@/components/*`, `@/layouts/*`, `@/stores/*`, `@/styles/*`, `@/i18n/*`, `@/contents/*`, `@/assets/*`.
- Remove all `console` calls before finishing. Use `import.meta.env` instead of `process.env`.
- Svelte 5 runes only: `$props()`, `$state()`, `$derived()`, `$bindable()`, `$effect()`. Render children with `{@render children?.()}`. Use `<script lang="ts" module>` for exports. Keep at most two attributes per line when single-line and one per line when multiline.
- Icons use `@iconify/svelte` with `<Icon icon="lucide:icon-name" />`. Never import `@lucide/svelte`.
- All user-facing text must be added to both `src/i18n/en.json` and `src/i18n/vn.json`. Vietnamese `vn.json` must use direct UTF-8 characters, never `\uXXXX` escapes. Never hardcode visible copy in components.
- Use UnoCSS atomic classes inline with the required `:uno: ` class prefix in `.astro` and `.svelte` class attributes so `transformerCompileClass` can process them. Do not add raw CSS utility files. Do not set `font-family` in raw CSS or `<style>` blocks. Use `cn()` from `@/lib/utils` for dynamic class merging.
- Fonts are configured by `presetWebFonts` in `uno.config.ts`. `font-primary` is Be Vietnam Pro and must be applied on `<body>` in layouts so all text inherits it. `font-mono` is JetBrains Mono and applies to code, pre, and code blocks. Do not import fonts manually with link tags.
- Use shadcn-svelte patterns: `bits-ui` primitives, `tailwind-variants` (`tv()`), `cn()` class merging, and the zen tokens from `uno.config.ts`. When installing components into `src/components/ui/`, run the `fix-shadcn` skill.
- Output is static for GitHub Pages only. No SSR, no server endpoints, no adapter features that require a runtime. RSS, sitemap, and OG routes stay static.
- Build hygiene: do not abuse `pnpm build`. Run it only when strictly necessary, such as verifying a structural or routing change, and delete `dist/` immediately after verification.
- Run `pnpm lint`, `pnpm format`, and `pnpm format:check` for lint and formatting. Lint uses Oxlint and formatting uses Oxfmt through the repository configs, so use these commands rather than invoking the engines directly.
- Before implementing any feature or behavior change, write the failing test first and confirm it fails for the expected reason.
- Report every command actually run and its actual outcome. Never claim an unrun check passed and never weaken a gate.
- Do not commit, push, tag, or open a pull request unless the user asked for it.

## Test-First Gate

Before implementing any feature or behavior change, write the failing test first and confirm it fails for the expected reason. Vitest is configured for pure Node.js tests through `pnpm test` (`vitest.config.ts`, `src/**/*.test.ts`, `plugins/**/*.test.ts`). When a behavioral layer still has no test harness, add the minimal harness as part of the first change, then follow the red-green-refactor loop:

1. Write the failing test that describes the behavior.
2. Run it and confirm it fails for the expected reason.
3. Write the smallest implementation that passes.
4. Run the focused test, then the full suite.
5. Refactor only with the suite green.

For documentation and static configuration changes, define the concrete verification command or inspection before editing, run it after, and report the exact result. A bug fix starts with a test that reproduces the bug. A behavior-preserving refactor keeps existing tests green and adds characterization coverage when behavior is not already covered.

Never claim a test or check passed unless the command was run. Report the command and its result. A failing check is acceptable only when the missing harness is part of scheduled work and the gap is reported.

## Workflow

Multi-part work follows the roster sequence: architect, developer, reviewer, integrator. Each role has one owner per file and one writer at a time. Cross-scope work is handed to the owning specialist instead of edited in the same pass. The full contract is in [AGENT_DIRECTORY.md](AGENT_DIRECTORY.md).

A change is done only when the owning role reports:

- The files changed and the ownership boundary they belong to.
- The behavior covered and the test or check that proves it.
- Every command run with its actual result.
- Unresolved risks, skipped checks, or follow-up work.

## Client Entry Points

| Client             | Agent definitions   | Project instructions                                                      |
| ------------------ | ------------------- | ------------------------------------------------------------------------- |
| OpenCode           | `.opencode/agents/` | `AGENTS.md`, `AGENT_DIRECTORY.md`, `opencode.json`, `.opencode/commands/` |
| Codex              | `.codex/agents/`    | `AGENTS.md`, `.codex/config.toml`, `.codex/TEAM_WORKFLOW.md`              |
| Claude Code        | `.claude/agents/`   | `AGENTS.md`, `.claude/CLAUDE.md`, `.claude/settings.json`                 |
| Google Antigravity | `.agents/agents/`   | `AGENTS.md`, `.agents/rules/`, `.agents/workflows/`                       |

The same role names and ownership exist in every client. A roster change lands in all four locations in one commit. OpenCode agents pin `opencode-go/deepseek-v4.1-flash#max` (DeepSeek V4.1 Flash), and `opencode.json` sets it as the project default. Claude Code and Antigravity use `model: inherit`; Codex uses its configured default.

## Orca

Multi-agent work runs through Orca worktrees, agent launches, and `orca orchestration`. Load `orca-cli` and `orchestration` before dispatching, accepting, or handing off work. Every OpenCode dispatch passes `--model opencode-go/deepseek-v4.1-flash#max`. Report the worktree, agent handle, prompt outcome, and verification evidence. Use Orca mail instead of typing into another agent's terminal. Never poll; end the turn and let Orca wake you. Codex child agents inherit the parent turn sandbox and approval state, so spawn read-only work from a read-only session.

## Skills

All shared and project skills live in `.agents/skills/`. Load the skill named by the roster before starting work that it covers. [SKILL.md](SKILL.md) is the human-readable catalog and `skills-lock.json` pins the installed sources.

Project-specific skills are `fix-shadcn`, `unocss-styling`, `gsap-animations`, and `github-workflow`. Use the `context7` skill or the context7 MCP server configured in `opencode.json` for current Astro, Svelte, UnoCSS, GSAP, and Takumi documentation. Use `typescript-expert` and `typescript-best-practices` for TypeScript work.

Shared modes: `ponytail` for the smallest working solution and `caveman` for compressed output. Load them when the user asks or the task calls for them. Use `find-skills` when a task needs a capability that no installed skill covers. When a skill is unavailable, follow the repository documents and say so in the report instead of inventing its guidance.

Every role follows the Graphify rule below. Vendored skill text under `.agents/skills/` is upstream content and may keep its original glyphs and examples; the no-emoji rule applies to first-party files, commits, toasts, and logs.

## Commands

| Command        | Purpose                                                               |
| -------------- | --------------------------------------------------------------------- |
| `pnpm install` | Install dependencies with pnpm, never npm or yarn                     |
| `pnpm dev`     | Start the Astro dev server on port 3000                               |
| `pnpm lint`    | Run the repository lint gate                                          |
| `pnpm format`  | Auto-fix lint and formatting issues                                   |
| `pnpm format:check` | Check lint and formatting without writing changes                |
| `pnpm test`    | Run the Vitest test suite                                             |
| `pnpm build`   | Production static build to `dist/`, delete `dist/` after verification |
| `pnpm preview` | Preview the production build                                          |

Lefthook runs `pnpm lint` and `pnpm format:check` on pre-commit. On pull requests to `main` with pnpm 11.11 and Node.js 24, `.github/workflows/lint.yml` runs `pnpm lint`, `pnpm format:check`, and `pnpm check`, while `.github/workflows/test.yml` runs `pnpm test`.

OpenCode commands in `.opencode/commands/`:

| Command       | Purpose                                                                         |
| ------------- | ------------------------------------------------------------------------------- |
| `lint-fix`    | Run `pnpm lint`, then `pnpm format`, then verify `pnpm lint`                    |
| `build-check` | Run the production build, fix errors, confirm, and clean `dist/`                |
| `fix-shadcn`  | Fix newly installed shadcn-svelte components for UnoCSS and project conventions |

Do not abuse production builds. Remove `dist/` after validation if it was created only for a check.

## Repository Invariants

- The site is a static export for GitHub Pages at `https://hope-art.app`. Never introduce SSR-only features.
- The default locale is `vn` with prefix disabled for the default locale; supported locales are `en` and `vn`. Both `src/i18n/en.json` and `src/i18n/vn.json` change together.
- Fonts load through `presetWebFonts` in `uno.config.ts`; `font-primary` on `body` and `font-mono` on code are part of the visual contract.
- The visual language is minimalistic artistic Japanese Zen-like system design using the `zen` theme tokens in `uno.config.ts`. Keep pages responsive on mobile and desktop.
- Icons come from `@iconify/svelte` with `lucide:*` names. shadcn-svelte components in `src/components/ui/` must follow the `fix-shadcn` procedure.
- `graphify-out/` is a local cache and is never committed. `dist/` is generated output and is deleted after build verification.
- Keep one owner per pull request scope. A pull request is ready only when it is assigned and labeled.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Graphify is the first context source for every agent. Before any task that reads, plans, reviews, or changes code:

1. Check whether `graphify-out/graph.json` exists.
2. If it exists, run `graphify query "<question>"` before the first grep, search, or source-file read.
3. If it is missing, build it with `graphify . --code-only` or, when API-backed extraction is configured, `graphify .` before starting.
4. Put this rule in every subagent and Orca worker prompt that explores code.

Use `graphify path "<A>" "<B>"` for relationships, `graphify explain "<concept>"` for a node neighborhood, and `graphify section "<heading>"` when the answer is under a Markdown heading. Results carry file:line citations and EXTRACTED, INFERRED, or AMBIGUOUS edge tags. Read raw files only for lines the graph or an earlier read already located.

Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip Graphify when the task is about stale or incorrect graph output, or the user explicitly says not to use it. If `graphify-out/wiki/index.md` exists, use it for broad navigation. Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.

After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost). `graphify-out/` is a local cache and is never committed.

The OpenCode plugin, Codex hook, Claude Code hooks, and Antigravity rules and workflow are generated by `scripts/install_graphify_integrations.sh` and verified by `scripts/check_graphify_integrations.sh`.
