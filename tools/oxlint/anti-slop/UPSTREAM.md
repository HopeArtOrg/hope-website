# Anti-slop plugin provenance

Source repository: [dmmulroy/anti-slop](https://github.com/dmmulroy/anti-slop)

Source commit: `63dbb09f73438e550a6991dc6d778f979ffbf183`

Source snapshot: `skills/install-anti-slop/assets/anti-slop` from the `install-anti-slop` skill recorded in `skills-lock.json` (hash `3d0294ca7cca885e1c676fe52ca49f127089ec7aa6e6e3e5fb2d9a38333ad1b3`).

Installed by: `node <skill>/scripts/install.mjs` into `tools/oxlint/anti-slop/`.

Installed plugin paths:

- `tools/oxlint/anti-slop/index.ts` (generic rules)
- `tools/oxlint/anti-slop/effect/index.ts` (opt-in Effect rules, copied but not registered because this repository does not depend on `effect`)
- `tools/oxlint/anti-slop/vendor/eslint-stylistic/` (vendored padding-line rule, license, and upstream record preserved verbatim)

Pristine snapshot checksum: SHA-256 `9deed4cb455b9a6251001dc3a525d5b5e2c6ef989dd1c01e804c2edf0a697415` for `tools/oxlint/anti-slop/index.ts`.

Intentional deviations: none. Local project rules live separately in `tools/oxlint/hope-website-plugin.mjs`.
