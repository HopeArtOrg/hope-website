---
trigger: always_on
description: Consult the graphify knowledge graph at graphify-out/ for codebase and architecture questions.
---

## graphify

Graphify is the first context source for every agent. This project has a graphify knowledge graph at graphify-out/.

Before any task that reads, plans, reviews, or changes code:

1. Check whether `graphify-out/graph.json` exists.
2. If it exists, run `graphify query "<question>"` (CLI) or `query_graph` (MCP) before the first grep, search, or source-file read.
3. If it is missing, build it with `graphify . --code-only` or, when API-backed extraction is configured, `graphify .` before starting.
4. Put this rule in every subagent and Orca worker prompt that explores code.

Use `graphify path "<A>" "<B>"` / `shortest_path` for relationships, `graphify explain "<concept>"` / `get_node` for focused concepts, and `graphify section "<heading>"` / `get_section` when the answer is under a Markdown heading. These return a scoped subgraph, usually much smaller than `GRAPH_REPORT.md` or raw grep output. Read raw files only for lines the graph or an earlier read already located.

If `graphify-out/wiki/index.md` exists, navigate it instead of reading raw files. Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context. Only skip Graphify when the task is about stale or incorrect graph output, or the user explicitly says not to use it.

After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost). `graphify-out/` is a local cache and is not committed.
