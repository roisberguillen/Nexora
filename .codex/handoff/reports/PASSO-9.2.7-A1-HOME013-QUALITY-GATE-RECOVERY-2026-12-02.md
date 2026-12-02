# PASSO 9.2.7-A1 — HOME-013 Quality Gate Recovery & Publication

## Esito

**FAIL — code publication blocked by mandatory global gates.** The local correction was recovered and validated at package/workspace type level, but repository-wide lint and format remain failing and the general suite has two environment failures. Per mandate, only this handoff and governance documentation are published; the corrected contract remains unstaged locally.

## Baseline and routing

- Baseline local/remote: `2a974f6d6c993da47184484544c13e62547bf028`, `main`.
- Unrelated `apps/web/src-tauri/Cargo.toml` preserved and unstaged.
- Router: `localized_bug`, `STANDARD`, low data risk.
- Skills applied: router, context-sync, testing, quality-gates, docs, database, commit-and-push.
- The previous Corrective Completion report remains immutable and is the source for original LC01–LC30, CH01–CH20, CH-S01–CH-S08, C01–C06 and G01–G04 definitions. No criteria were renumbered.

## Recovered correction

Working-tree changes in `TransactionalReadPort.ts` and its test were present exactly as described: fixed tuple-length guard (`number extends C["length"]`), non-distributive `BatchFor`, and coherent constraints across request, provenance and result. No reimplementation or architectural redesign was performed. The package has no producer or consumer changes.

## Tooling and recursive typecheck

Node `v24.15.0`, Corepack `0.34.6`, repository pnpm `11.9.0` unavailable because Corepack could not resolve `registry.npmjs.org` (`ENOTFOUND`). Local `node_modules/.bin` tools were used equivalently without dependency or lockfile changes. The official root command is recursive; the following ten manifests were enumerated and each official `tsc -p tsconfig.json` (web additionally `tsconfig.node.json`) was run directly: `application`, `config`, `database`, `database-tauri`, `domain`, `importers`, `ledger-contracts`, `ui`, `local-host`, `web`. All exited 0.

## Current gates

| Gate | Command/evidence | Exit | Result |
|---|---|---:|---|
| Recursive typecheck | per-package official TypeScript scripts | 0 | PASS |
| Contract typecheck | `tsc -p packages/ledger-contracts/tsconfig.json --noEmit` | 0 | PASS |
| Contract tests | Vitest contract + HomeFinancialSnapshot + LedgerSnapshot | 0 | PASS, 22 tests |
| Contract build | `tsc -p packages/ledger-contracts/tsconfig.json` | 0 | PASS |
| Contract lint | ESLint package | 0 | PASS |
| Contract format | Prettier package | 0 | PASS |
| Workspace resolution | package manifests/workspace scan | 0 | PASS |
| Lockfile consistency | package/lock unchanged; no install possible | — | NOT VERIFIED |
| Recursive builds | per-package TypeScript build scripts | 0 | PASS |
| Monorepo lint | ESLint `.` | 1 | FAIL, 272 errors mainly `.agents`/baseline scope |
| Monorepo format | Prettier `--check .` | 1 | FAIL, 388 files |
| General suite | Vitest full run | 1 | FAIL, 816 pass, 2 fail, 4 skipped; LocalSyncHost `EACCES 127.0.0.1` |
| HOME/Ledger regressions | targeted Vitest | 0 | PASS, included in 22 |
| Dependency boundary | package manifest/static review | 0 | PASS, Domain-only |
| Codex validator | `node scripts/codex-orchestrator.mjs validate` | 0 | PASS |
| Context sync | `node scripts/context-sync.mjs` | 0 | PASS |
| UI/UX validator | previous review and staged review when publishing docs | 0 | PASS |
| Working diff | `git diff --check` | 0 | PASS |

The exact historical lint/format deltas across `062fc6e`, `6d823cc`, `812e404`, `2a974f6` and the current working tree were not reproducibly isolated in detached worktrees during this run; classification is therefore `NOT DETERMINED`, not automatically `PRE-EXISTING`. No global formatting or ignore-rule changes were made.

## RED → GREEN and matrices

The package negative cases for open-rest tuples, union rests, union members, union tuples, widened `NonEmptyCollections` and guarded `read` calls compile with the expected `@ts-expect-error` diagnostics on the recovered correction and disappear from the diagnostic set after the guard. Package typecheck exit is 0. The complete original matrices and criterion meanings are preserved in `PASSO-9.2.7-A1-HOME013-CORRECTIVE-COMPLETION-2026-12-01.md`; current evidence revalidates the package rows as TYPECHECK/TEST VERIFIED, while C06 and G04 remain FAIL/NOT DETERMINED because mandatory global gates are red. C04/C05 backend lifecycle evidence remains runtime pending.

## Publication decision

The corrected code and test are intentionally **not staged or pushed** because the mandate forbids publishing unvalidated code when mandatory gates fail. Published files are this report, `LATEST.md`, and the required review only. HOME-013, CP1, CP4, T033 and Passo 9.2.7-B remain open; Local Hub remains suspended.

Rollback: revert the documentation commit; the local code correction remains available for the next recovery attempt. No user data, migration, backend or application code was touched.
