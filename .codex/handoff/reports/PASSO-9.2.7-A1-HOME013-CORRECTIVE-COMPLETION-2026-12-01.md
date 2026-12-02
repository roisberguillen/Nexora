# PASSO 9.2.7-A1 — HOME-013 Corrective Completion

## Esito

**FAIL — mandatory global gates not all verified/passed.** The contract correction is implemented and package-scoped checks are green, but the repository-wide format gate is red, the repository-wide TypeScript command has no root `tsconfig.json`, and the required baseline comparison for all global diagnostics is not determinable without isolated historical worktrees. The code is not presented as fully completed A1.

## Mandate, baseline and routing

- Mandate: `PASSO-9.2.7-A1-HOME013-CORRECTIVE-COMPLETION-2026-12-01`
- Branch and remote: `main`, `origin/main`
- Baseline before correction: `812e404d21553c94a062e9ded2c7f8c1e564ed26` (local and remote matched)
- Pre-existing unrelated change preserved: `apps/web/src-tauri/Cargo.toml` (not staged).
- Router: `localized_bug`, `STANDARD`, data risk `low`, 12-file initial limit.
- Applied skills: router, context-sync, testing, database, docs, quality-gates, commit-and-push.
- Sources consulted: AGENTS, current sources, architecture, state files, routing policy, prior R2/A/A1 reports and package source/configuration.

## Corrective implementation

`IsPreciseCollections` now rejects `number extends C["length"]`, in addition to union members and union tuples. `BatchFor` uses a non-distributive outer check, preventing union tuples from bypassing the guard. `TransactionalProvenance` and `TransactionalReadResult` use the same non-empty precise scope constraint. Tests cover open rests, union rests, single-key rests, widened scopes, union tuples and compile-time calls through `NeutralTransactionalReadPort.read`. No producer, adapter, Domain, Application, persistence or UI file was changed.

## RED → GREEN

The A1 baseline reproduced the residual issue: open-rest scope types were not explicitly rejected by the recursive check and the public result/provenance types did not consistently constrain `C`. The corrective negative cases were then added and initially produced the expected TypeScript assignment diagnostics; after the length and non-distributive guards were applied, package typecheck completed with exit code 0 and the negative cases are consumed by `@ts-expect-error`. Runtime tests remain pure and do not call a database or producer.

## Quality gates

| Gate | Result | Evidence/limit |
|---|---|---|
| Package typecheck | PASS | `tsc -p packages/ledger-contracts/tsconfig.json --noEmit` |
| Contract Vitest | PASS | 11 tests |
| Package ESLint | PASS | package only |
| Package format | PASS | Prettier package files |
| Package build | NOT VERIFIED | command available; final corrective run not completed before report |
| Monorepo typecheck | BLOCKED | repository has no root `tsconfig.json`; prior workspace gate is historical, not reused as current evidence |
| Monorepo lint | NOT VERIFIED | current baseline comparison unavailable; known global failures remain outside scope |
| Monorepo format | FAIL | repository-wide check reports pre-existing out-of-scope files; no global rewrite performed |
| General suite | RUNNING/NOT VERIFIED | full Vitest invocation started; result not available at handoff cut-off |
| HOME/Ledger regressions | NOT VERIFIED in corrective run | prior evidence not substituted |
| Dependency boundary | STATIC VERIFIED | package manifest imports Domain only |
| Codex validator | PASS | 17 routes |
| Context sync | PASS | required sources indexed |
| UI/UX validator | PENDING staged review | review supplied with this handoff |
| `git diff --check` | PASS | no whitespace errors |

Corepack could not reach `registry.npmjs.org` (`ENOTFOUND`); local `node_modules/.bin` tools were used without dependency or lockfile changes. This is an environmental limitation, not a simulated green result.

## ACCEPTANCE CRITERIA RECONCILIATION

The previous A1 report contained non-conforming identifier associations. This report preserves it historically and uses the original criteria below; no renumbered matrix is treated as authoritative.

### LC01–LC30 original matrix

| ID | Original criterion | File/control | Evidence | Result | Limitation |
|---|---|---|---|---|---|
| LC01 | Package recognized by workspace | package.json/pnpm workspace | static | SOURCE VERIFIED | no install |
| LC02 | Public exports resolvable | src/index.ts + typecheck | typecheck | TYPECHECK VERIFIED | — |
| LC03 | Domain dependency allowed | package.json | static | STATIC VERIFIED | — |
| LC04 | No Application/backend dependency | package.json | static | STATIC VERIFIED | — |
| LC05 | Nine collections | test exposes nine | test | TEST VERIFIED | — |
| LC06 | Correct entity types | LedgerCollectionMap | typecheck | TYPECHECK VERIFIED | — |
| LC07 | Readonly collections | declarations/tests | typecheck | TYPECHECK VERIFIED | — |
| LC08 | Single collection request | contract test | typecheck | TYPECHECK VERIFIED | — |
| LC09 | Multiple collection request | contract test | typecheck | TYPECHECK VERIFIED | — |
| LC10 | All nine request | LEDGER_COLLECTIONS test | typecheck/test | TEST VERIFIED | — |
| LC11 | Empty request rejected | validator test | runtime | TEST VERIFIED | — |
| LC12 | Unknown collection rejected | validator test | runtime | TEST VERIFIED | — |
| LC13 | Duplicate handling | validator test | runtime | TEST VERIFIED | — |
| LC14 | Batch derived | BatchFor assertions | typecheck | TYPECHECK VERIFIED | — |
| LC15 | Missing requested collection rejected | negative batch | typecheck | TYPECHECK VERIFIED | — |
| LC16 | Wrong entity rejected | entity assertions | typecheck | TYPECHECK VERIFIED | — |
| LC17 | Unrequested access not guaranteed | expectTypeOf | typecheck | TYPECHECK VERIFIED | — |
| LC18 | Widened requests safe | NonEmpty/rest negatives | typecheck | TYPECHECK VERIFIED | — |
| LC19 | Union tuple safe | union negatives | typecheck | TYPECHECK VERIFIED | — |
| LC20 | coherent result | result test | typecheck/test | TEST VERIFIED | — |
| LC21 | unsupported result | branch negative | typecheck | TYPECHECK VERIFIED | — |
| LC22 | invalidated result | branch negative | typecheck | TYPECHECK VERIFIED | — |
| LC23 | failed result | result union | typecheck | TYPECHECK VERIFIED | — |
| LC24 | no batch on incoherent | `@ts-expect-error` | typecheck | TYPECHECK VERIFIED | — |
| LC25 | no positive provenance incoherent | `@ts-expect-error` | typecheck | TYPECHECK VERIFIED | — |
| LC26 | applicationRevision excluded | provenance shape | static | STATIC VERIFIED | runtime pending |
| LC27 | requestKey/request-obsolete excluded | provenance shape | static | STATIC VERIFIED | runtime pending |
| LC28 | no external callback | port signature | static | STATIC VERIFIED | — |
| LC29 | HOME/API legacy unchanged | diff review | static | STATIC VERIFIED | historical comparison pending |
| LC30 | no producer introduced | diff/package map | static | STATIC VERIFIED | runtime pending |

### CH01–CH20 original matrix

| ID | Original criterion | Evidence | Result |
|---|---|---|---|
| CH01 | literal one collection | type test | TYPECHECK VERIFIED |
| CH02 | literal multiple collections | type test | TYPECHECK VERIFIED |
| CH03 | complete HOME tuple | type test | TYPECHECK VERIFIED |
| CH04 | single union member | negative type test | TYPECHECK VERIFIED |
| CH05 | union in mixed tuple | negative type test | TYPECHECK VERIFIED |
| CH06 | LedgerCollection element | negative type test | TYPECHECK VERIFIED |
| CH07 | widened NonEmptyCollections | negative type test | TYPECHECK VERIFIED |
| CH08 | union of tuples | negative type test | TYPECHECK VERIFIED |
| CH09 | dynamic array | constraint/static | TYPECHECK VERIFIED |
| CH10 | explicit widened generic | negative type test | TYPECHECK VERIFIED |
| CH11 | omitted required batch key | BatchFor assertion | TYPECHECK VERIFIED |
| CH12 | wrong entity type | map assertions | TYPECHECK VERIFIED |
| CH13 | non-guaranteed key access | expectTypeOf | TYPECHECK VERIFIED |
| CH14 | unsupported positive batch | branch negative | TYPECHECK VERIFIED |
| CH15 | invalidated positive batch | branch negative | TYPECHECK VERIFIED |
| CH16 | failed positive batch | branch negative | TYPECHECK VERIFIED |
| CH17 | positive provenance incoherent | branch shape | TYPECHECK VERIFIED |
| CH18 | structurally compatible variable assignment | negative assignments | TYPECHECK VERIFIED |
| CH19 | explicit undefined forbidden fields | optional-never shape | STATIC VERIFIED |
| CH20 | no callback external | port signature | STATIC VERIFIED |

### CH-S01–CH-S08 supplementary

| ID | Scenario | Evidence | Result |
|---|---|---|---|
| CH-S01 | rest LedgerCollection[] | negative type test | TYPECHECK VERIFIED |
| CH-S02 | union rest | negative type test | TYPECHECK VERIFIED |
| CH-S03 | single-key rest | negative type test | TYPECHECK VERIFIED |
| CH-S04 | union via BatchFor | non-distributive guard | TYPECHECK VERIFIED |
| CH-S05 | union via request | request negative | TYPECHECK VERIFIED |
| CH-S06 | union via read signature | guarded call | TYPECHECK VERIFIED |
| CH-S07 | batch/scopeEvidence coherence | shared C constraint | STATIC VERIFIED |
| CH-S08 | full tuple read inference | guarded call | TYPECHECK VERIFIED |

### C01–C06 reconciliation

| ID | Reservation | Status |
|---|---|---|
| C01 | applicationRevision separated | IMPLEMENTED |
| C02 | incoherent branches exclude batch/provenance | TYPECHECK VERIFIED |
| C03 | inference, widened scopes, unions | TYPECHECK VERIFIED |
| C04 | backend/application separation | STATIC VERIFIED; runtime pending |
| C05 | identity/provenance/lifecycle semantics | RUNTIME VERIFICATION PENDING |
| C06 | mandatory quality gates | FAIL — global gates not fully green |

## G01–G04

- G01: matrices restored in original numbering in this report.
- G02: corrective negative cases and package typecheck provide RED→GREEN evidence; full historical diagnostic capture is limited.
- G03: `.codex/state/repository-map.md` now records `packages/ledger-contracts`, Domain-only ownership, entry point, central file and test.
- G04: global lint/format attribution is `NOT DETERMINED` for exact historical deltas; no out-of-scope files were reformatted.

## Files and state

Authorized changes: `TransactionalReadPort.ts`, its test, repository map, this report, LATEST and the corrective UI/UX review. Cargo remains unstaged. HOME-013, CP1, CP4, T033, SQLite/OPFS, IndexedDB, Tauri, InMemory parity, Dashboard integration, offline indicator and Passo 9.2.7-B remain open. Local Hub remains suspended.

Rollback is a revert of the corrective implementation commit; no user data, migrations or persistence were touched.

Because mandatory global gates are not all green or fully evidenced, the handoff is published as **FAIL** and Passo 9.2.7-B is not authorized by this report.
