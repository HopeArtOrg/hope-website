# Codex Agent Team

Codex custom agents in `.codex/agents/` mirror the roles in `.opencode/agents/`, `.claude/agents/`, and `.agents/agents/`. Root instructions stay in `AGENTS.md`; ownership stays in `AGENT_DIRECTORY.md`; the skill catalog stays in `SKILL.md`.

## Procedure

1. `architect` reads the request, the relevant documents, and the ownership boundaries. It returns assumptions, a scoped plan, dependencies, acceptance criteria, and the failing test or smallest verification check each slice needs. It does not edit files.
2. `developer` implements the assigned slice only after writing the failing test first and confirming it fails for the expected reason; for documentation or static configuration changes where no test harness applies, define the smallest verification check before editing. The developer stays inside the owner boundary. When a slice belongs to a specialist, that specialist owns the edit and follows the same report. Independent slices may run in parallel only when they do not edit the same files.
3. `reviewer` receives the final diff and verification evidence. It is read-only and reports severity-ranked findings with file and line references. Findings return to the developer or owning specialist; changed work gets another review.
4. `integrator` combines the plan, the developer report, and the review findings. It checks ownership, scope, required commands, and the final diff, then prepares the delivery summary. Every opened or updated pull request is assigned to its owner and carries at least one repository label.

The root agent owns orchestration and the final response. No phase is complete until its output is returned. Apply the skills named in `AGENT_DIRECTORY.md` and report commands with their actual outcomes; never claim checks that were not run.

## Graphify

Graphify is the first context source. Check whether `graphify-out/graph.json` exists. If it exists, each phase starts codebase questions with `graphify query "<question>"` before broad grep or source reads. If it is missing, build it with `graphify . --code-only` or, when API-backed extraction is configured, `graphify .`. Use `graphify path`, `graphify explain`, and `graphify section` for relationships and concepts. The architect passes this rule into every worker prompt. The developer runs `graphify update .` after code changes. The reviewer confirms graph use and freshness before reporting ready for integration. If the graph is stale, say so and rebuild before relying on it. `graphify-out/` is a local cache and is not committed.

## Orca

Multi-agent work runs through Orca worktrees, agent launches, and `orca orchestration`. Load `orca-cli` and `orchestration` before dispatching, accepting, or handing off work. Every OpenCode dispatch passes `--model opencode-go/deepseek-v4.1-flash#max`. Report the worktree, agent handle, prompt outcome, and verification evidence; use Orca mail instead of typing into another agent's terminal. Never poll; end the turn and let Orca wake you.

## Required Checks

| Change area                    | Checks                                                                                                                                       |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Codebase question              | `graphify query "<question>"` before the first source read; `graphify update .` after edits                                                  |
| Documentation and agent config | `pnpm lint`; `pnpm test`; verify links and all four client role sets match; run `npx skills list` when skills change                         |
| Frontend                       | `pnpm lint`; `pnpm test`; `pnpm build` only when a routing or structural change requires it, then delete `dist/`                             |
| Release and build              | `pnpm lint`; `pnpm test`; run `nix flake check` when the flake or dev shell changes; verify GitHub Pages static output when workflows change |
| Skills                         | `npx skills list`; confirm `.agents/skills/<name>/SKILL.md` and `skills-lock.json` entries exist                                             |
| Graphify integrations          | `sh scripts/check_graphify_integrations.sh`; refresh with `sh scripts/install_graphify_integrations.sh` when CLI updates land                |
