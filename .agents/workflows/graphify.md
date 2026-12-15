---
name: graphify
description: Turn the repository into a navigable knowledge graph and query it first
---

# Workflow: graphify

Follow the graphify rule in `AGENTS.md` and the graphify skill for the full pipeline.

If no path argument is given, use `.` (current directory).

1. Check whether `graphify-out/graph.json` exists.
2. If it exists, run `graphify query "<question>"` before the first grep, search, or source read.
3. If it is missing, build it with `graphify . --code-only` or, when API-backed extraction is configured, `graphify .` before starting.
4. Use `graphify path`, `graphify explain`, and `graphify section` for focused follow-ups.
5. Run `graphify update .` after code changes.

`graphify-out/` is a local cache and is not committed.
