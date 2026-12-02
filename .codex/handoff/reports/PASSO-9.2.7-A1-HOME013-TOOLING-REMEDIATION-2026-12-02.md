# PASSO 9.2.7-A1 — Scoped Tooling Remediation

## Baseline and scope

- Branch: `codex/home013-a1-contract-hardening`
- Starting HEAD: `ec2f5af12a5b3c88e93c49960715e3f19fe14178`
- Main baseline: `5cf7c6e0452d40dd571150578dc748cff65a6e16` (unchanged)
- Cargo change in `apps/web/src-tauri/Cargo.toml` preserved and excluded.

## Changes

ESLint environment overrides were added for the browser-oriented design-taste assets/scripts and intentional empty catches in `.agents`. Confirmed diagnostics were corrected in the affected design-system and design-taste scripts (unused bindings, caught-error causes and narrowly scoped regex exceptions). No application, contract, dependency, lockfile, snapshot or design-token behavior was changed.

## Evidence

| Gate | Result |
|---|---|
| ESLint `--max-warnings=0` | PASS — 0 errors, 0 warnings |
| Prettier on modified files | FAIL — five `.agents` scripts retain repository line-ending/style drift |
| TypeScript ledger-contracts noEmit | PASS |
| Vitest ledger/Home/LedgerSnapshot | PASS — 3 files, 22 tests |
| Orchestrator validate | PASS |
| Context sync | PASS |
| `git diff --check` | PASS |
| Frozen/offline pnpm install | BLOCKED — Corepack attempted `https://registry.npmjs.org/pnpm/-/pnpm-11.9.0.tgz`, DNS `ENOTFOUND registry.npmjs.org` |
| Global Prettier | FAIL — pre-existing repository-wide formatting drift remains outside this scoped tooling change |

The Project Manifest was not regenerated because the mandatory global formatting gate remains unresolved and the manifest must be generated only from the final documented candidate. No dependency or lockfile changes were made.

## Reservations

This is `PASS WITH RESERVATIONS`, not final acceptance: global Prettier, frozen/offline installation and previously documented runtime/visual reservations remain open. HOME-013 and CP1/CP4 are not closed. Passo 9.2.7-B remains unauthorized.

## Publication

This report and `LATEST.md` are the only handoff documents authorized for publication by this mandate. Main is not modified.
