# Hope Website Agent Directory

[AGENTS.md](AGENTS.md) is the canonical rule set. This file is the roster: every role, what it owns, what it may do, and where each client keeps its definition.

## Client Definitions

| Client             | Roster location              | Frontmatter                                                                                                   |
| ------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| OpenCode           | `.opencode/agents/<name>.md` | `description`, `mode: subagent`, `model: opencode-go/deepseek-v4.1-flash#max`, optional V2 `permissions` list |
| Codex              | `.codex/agents/<name>.toml`  | `name`, `description`, `sandbox_mode`, `developer_instructions`                                               |
| Claude Code        | `.claude/agents/<name>.md`   | `name`, `description`, `tools`, `model: inherit`                                                              |
| Google Antigravity | `.agents/agents/<name>.md`   | `name`, `description`, `tools`, `mainAgent`, `subagent`, `model`, `commandExecutionPolicy`, `skills`          |

Role bodies stay consistent across all four locations. Every role change lands in `.agents/agents/`, `.opencode/agents/`, `.codex/agents/`, and `.claude/agents/` in one commit. The roster is `architect`, `developer`, `reviewer`, `integrator`, `frontend`, `release`, and `docs`.

## Model Policy

Every OpenCode agent pins `opencode-go/deepseek-v4.1-flash#max` (DeepSeek V4.1 Flash), and `opencode.json` sets the same model as the project default. Claude Code and Antigravity use `model: inherit`; Codex uses its configured default. Every Orca dispatch for these roles passes the OpenCode model explicitly with `--model opencode-go/deepseek-v4.1-flash#max`.

## Orca

Multi-agent work runs through Orca worktrees, agent launches, and `orca orchestration`. Load `orca-cli` and `orchestration` before dispatching, accepting, or handing off work. Every OpenCode dispatch passes `--model opencode-go/deepseek-v4.1-flash#max`. Report the worktree, agent handle, prompt outcome, and verification evidence. Use Orca mail instead of typing into another agent's terminal. Never poll; end the turn and let Orca wake you.

Codex child agents inherit the parent turn sandbox and approval state. A role file `sandbox_mode` is advisory there, so spawn read-only work from a read-only Codex session.

## Workflow Roles

| Role         | Owns                                                                                                                                                                                               | OpenCode permissions                                                                                                                                                                                                                                                                             | Codex sandbox     | Claude Code tools                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------- |
| `architect`  | Scoped plans, ownership boundaries, acceptance criteria, and the failing test or smallest failing check each slice needs. Never implements.                                                        | `edit: deny`                                                                                                                                                                                                                                                                                     | `read-only`       | `Read, Grep, Glob, Bash`              |
| `developer`  | The assigned slice only, inside the architect scope, with the failing test written first before implementing any feature or behavior change; when no harness exists, add it with the first change. | default (write)                                                                                                                                                                                                                                                                                  | `workspace-write` | `Read, Grep, Glob, Bash, Edit, Write` |
| `reviewer`   | Independent review of the diff and evidence: correctness, ownership, security, compatibility, tests, conventions, static-hosting constraints, and scope.                                           | `edit: deny`; `shell: deny` except `git diff*`, `git status*`, `git show*`, `git log*`, read-only `gh pr` commands, `graphify query*`, `graphify path*`, `graphify explain*`, `graphify section*`, `graphify update*`, `npx skills list*`, `pnpm lint*`, `pnpm format:check*`, and `pnpm check*` | `read-only`       | `Read, Grep, Glob, Bash`              |
| `integrator` | Ownership overlaps, finding routing, final combined diff, required verification, and delivery summary. Write without commit or push.                                                               | default (write)                                                                                                                                                                                                                                                                                  | `workspace-write` | `Read, Grep, Glob, Bash, Edit, Write` |

## Domain Specialists

| Role       | Owned paths                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `frontend` | `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, `src/stores/`, `src/lib/animation-utils.ts`, `src/lib/constants.ts`, `src/lib/utils.ts`, `src/i18n/ui.ts`, `src/i18n/utils.ts`, `uno.config.ts`, `astro.config.ts`. Translation copy changes in `src/i18n/en.json` and `src/i18n/vn.json` follow the same frontend scope.                                                                                                           |
| `release`  | `flake.nix`, `flake.lock`, `.envrc`, `.github/workflows/`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json`, `svelte.config.js`, `.github/dependabot.yml`, lint, format, and tooling configuration files; `.lefthook.yml`.                                                                                                                                                                                                  |
| `docs`     | Root `*.md`, `.gitattributes`, `.github/*.md`, `AGENTS.md`, `AGENT_DIRECTORY.md`, `SKILL.md`, `skills-lock.json`, agent definitions under `.opencode/`, `.codex/`, `.claude/`, and `.agents/`, plus blog and guide content under `src/contents/` including `src/contents/schema.ts` and `src/content.config.ts`. The repository has no documentation pages under `public/`; `public/` holds static site assets and is not a documentation location. |

The root agent owns orchestration and the final answer. A specialist owns its paths; cross-scope changes are handed to the owner instead of edited in the same pass. Paths outside these tables are routed by the architect rather than claimed ad hoc.

## Handoff Contract

1. `architect` reads the request, the repository documents, and the ownership boundaries. It returns assumptions, scope, owners, dependencies, ordered slices, acceptance criteria, and the failing test or smallest verification check for each slice. It does not edit files.
2. `developer` writes the failing test first and confirms it fails for the expected reason before implementing any feature or behavior change, or defines the smallest verification check first for documentation and static configuration changes. The developer implements one slice, keeps edits inside the ownership boundary, and reports changed files, behavior covered, commands run, and risks. When a slice belongs to a specialist, that specialist owns the edit and follows the same reporting contract.
3. `reviewer` receives the final diff and evidence. It is read-only and reports severity-ranked findings with file and line references. Findings return to the developer or owning specialist; changed work gets another review.
4. `integrator` combines the plan, the developer report, and the review findings. It checks ownership, scope, required commands, and the final diff, then prepares the delivery summary. Integration does not override gates or discard findings.

No phase is complete until its output is returned. A pull request is ready only when it is assigned to its owner and carries at least one repository label.

## Skill Coverage

| Role         | Required skills                                                                                                                                                                                                                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `architect`  | `planning-and-task-breakdown`, `code-review-and-quality`, `git-workflow-and-versioning`, `codebase-design`, `improve-codebase-architecture`, `grill-me`, `context7`, `orca-cli`, `orchestration`                                                                                                                  |
| `developer`  | `test-driven-development`, `incremental-implementation`, `debugging-and-error-recovery`, `pragmatic-functional-programming`, `functional-programming-fundamentals`, `typescript-best-practices`, `install-anti-slop`, `context7`, `orca-cli`, `orchestration`, plus every skill required by the owning specialist |
| `reviewer`   | `code-review-and-quality`, `thermo-nuclear-code-quality-review`, `untangle-codebase`, `security-and-hardening`, `context7`, `orca-cli`, `orchestration`, plus the domain skill for the changed layer                                                                                                              |
| `integrator` | `git-workflow-and-versioning`, `code-review-and-quality`, `test-driven-development`, `codebase-design`, `context7`, `orca-cli`, `orchestration`                                                                                                                                                                   |
| `frontend`   | `svelte5-best-practices`, `svelte-code-writer`, `typescript-advanced-types`, `typescript-best-practices`, `unocss-styling`, `gsap-animations`, `fix-shadcn`, `ui-ux-pro-max`, `frontend-design`, `chrome-devtools`, `context7`, `orca-cli`, `orchestration`                                                       |
| `release`    | `nix-best-practices`, `git-workflow-and-versioning`, `github-actions`, `orca-cli`, `orchestration`                                                                                                                                                                                                                |
| `docs`       | `documentation-and-adrs`, `git-workflow-and-versioning`, `find-skills`, `essay`, `context7`, `orca-cli`, `orchestration`                                                                                                                                                                                          |

Every role follows the Graphify rule in [AGENTS.md](AGENTS.md) and loads `orca-cli` and `orchestration` for multi-agent work. Upstream companion skills referenced by role skills, including `grilling`, `domain-modeling`, `performance-optimization`, `constraint-driven-development`, `api-and-interface-design`, `deprecation-and-migration`, `shipping-and-launch`, `observability-and-instrumentation`, `browser-testing-with-devtools`, `code-simplification`, `principle-type-system-discipline`, and `principle-boundary-discipline`, are installed and listed in [SKILL.md](SKILL.md).

Shared modes: `ponytail` for the smallest working solution and `caveman` for compressed output. Load them only when the user asks or the task calls for them. Use `find-skills` when a task needs a capability that no installed skill covers.

## Required Checks

| Change area                    | Checks                                                                                                                                       |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Codebase question              | `graphify query "<question>"` before the first source read; `graphify update .` after edits                                                  |
| Documentation and agent config | `pnpm lint`; `pnpm test`; verify links and all four client role sets match; run `npx skills list` when skills change                         |
| Frontend                       | `pnpm lint`; `pnpm test`; `pnpm build` only when a routing or structural change requires it, then delete `dist/`                             |
| Release and build              | `pnpm lint`; `pnpm test`; run `nix flake check` when the flake or dev shell changes; verify GitHub Pages static output when workflows change |
| Skills                         | `npx skills list`; confirm `.agents/skills/<name>/SKILL.md` and `skills-lock.json` entries exist                                             |
| Graphify integrations          | `sh scripts/check_graphify_integrations.sh`; refresh with `sh scripts/install_graphify_integrations.sh` when CLI updates land                |

Report commands and their actual outcomes. Never claim an unrun check passed and never weaken a gate.

## Escalation

- Unclear ownership goes to `architect`; do not invent a specialist.
- Conflicting instructions resolve in this order: user request, `AGENTS.md`, `SKILL.md`, the owning role, then a skill default.
- A missing tool, credential, or manual step is reported to the user instead of worked around.
- A failing check blocks handoff unless the architect scoped the missing harness as scheduled work and the gap is reported in the handoff.
