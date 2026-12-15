#!/usr/bin/env sh

set -eu

fail() {
    echo "graphify integration check failed: $*" >&2
    exit 1
}

required="
.opencode/skills/graphify/SKILL.md
.opencode/plugins/graphify.js
.codex/skills/graphify/SKILL.md
.codex/hooks.json
.claude/skills/graphify/SKILL.md
.claude/settings.json
.agents/skills/graphify/SKILL.md
.agents/rules/graphify.md
.agents/workflows/graphify.md
scripts/install_graphify_integrations.sh
scripts/check_graphify_integrations.sh
"
for path in $required; do
    [ -f "$path" ] || fail "missing $path"
done

version=$(cat .opencode/skills/graphify/.graphify_version)
for path in .codex .claude .agents; do
    other=$(cat "$path/skills/graphify/.graphify_version")
    [ "$other" = "$version" ] || fail "$path graphify version $other does not match $version"
done

for path in .opencode .codex .claude .agents; do
    for reference in add-watch exports extraction-spec github-and-merge hooks query transcribe update; do
        [ -f "$path/skills/graphify/references/$reference.md" ] || fail "missing $path/skills/graphify/references/$reference.md"
    done
done

python3 -m json.tool .claude/settings.json >/dev/null || fail '.claude/settings.json is not valid JSON'
python3 -m json.tool .codex/hooks.json >/dev/null || fail '.codex/hooks.json is not valid JSON'

grep -q 'hook-guard search' .claude/settings.json || fail '.claude/settings.json has no graphify search hook'
grep -q 'hook-guard read' .claude/settings.json || fail '.claude/settings.json has no graphify read hook'
grep -q 'hook-guard compact' .claude/settings.json || fail '.claude/settings.json has no graphify compact hook'
grep -q 'hook-check' .codex/hooks.json || fail '.codex/hooks.json has no graphify hook'
grep -q 'graphify query' .agents/rules/graphify.md || fail '.agents/rules/graphify.md lacks the graphify query rule'
grep -q 'graphify' .opencode/plugins/graphify.js || fail '.opencode/plugins/graphify.js lacks the graphify reminder'
grep -q 'graphify-out/' .gitignore || fail '.gitignore does not ignore graphify-out/'
grep -q 'graphify-out/\*\* linguist-generated' .gitattributes || fail '.gitattributes does not mark graphify-out/ as linguist-generated'

[ "$(grep -ci '^## graphify$' AGENTS.md)" -eq 1 ] || fail 'AGENTS.md must contain exactly one graphify section'
[ "$(grep -ci '^## graphify$' .claude/CLAUDE.md)" -eq 1 ] || fail '.claude/CLAUDE.md must contain exactly one graphify section'

if find . -name '*.graphify-bak' -print -quit | grep -q .; then
    fail 'backup graphify files were left behind'
fi

for path in \
    .codex/hooks.json \
    .codex/skills/graphify/.graphify_version \
    .opencode/skills/graphify/.graphify_version \
    .claude/skills/graphify/.graphify_version \
    .agents/skills/graphify/.graphify_version \
    .claude/settings.json; do
    if [ -f "$path" ] && [ -n "$(tail -c 1 "$path")" ]; then
        fail "$path does not end with a newline"
    fi
done

for path in .agents/agents/*.md .opencode/agents/*.md .codex/agents/*.toml .claude/agents/*.md; do
    grep -q 'graphify query' "$path" || fail "$path lacks the graph-first rule"
done

for path in AGENTS.md .claude/CLAUDE.md .codex/TEAM_WORKFLOW.md; do
    grep -q 'graphify query' "$path" || fail "$path lacks the graphify query rule"
done

echo "Graphify integrations verified for OpenCode, Codex, Claude Code, and Google Antigravity."
