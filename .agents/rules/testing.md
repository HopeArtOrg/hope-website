---
trigger: always_on
description: Write tests before implementing behavior and report real check results.
---

## Test-First Gate

Before implementing any feature or behavior change, write the failing test first. Vitest is configured for pure Node.js tests through `pnpm test` (`vitest.config.ts`, `src/**/*.test.ts`, `plugins/**/*.test.ts`). When a behavioral layer still has no test harness, add the minimal harness as part of the first change, then follow the red-green-refactor loop:

1. Before implementing any feature or behavior change, write the failing test that describes the behavior.
2. Run it and confirm it fails for the expected reason.
3. Write the smallest implementation that passes.
4. Run the focused test, then the full suite.
5. Refactor only with the suite green.

For documentation and static configuration changes, define the concrete verification command or inspection before editing, run it after, and report the exact result. A bug fix starts with a test that reproduces the bug. A behavior-preserving refactor keeps existing tests green and adds characterization coverage when behavior is not already covered.

Never claim a test or check passed unless the command was run. Report the command and its result. Do not weaken a gate to make a check pass.
