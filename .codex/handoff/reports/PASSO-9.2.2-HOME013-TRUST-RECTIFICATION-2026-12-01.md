# PASSO-9.2.2 — HOME-013 Trust Rectification

## Baseline, routing and scope

Initial baseline: `main` at `ffbc5b4a1ae778fb71a642e9857d531e89e59c0f`, with pre-existing `apps/web/src-tauri/Cargo.toml` preserved and unstaged. Router: `localized_bug`, `STANDARD`, low data risk, Node equivalent. Skills: router, context-sync, UI/testing governance and commit-and-push. No repository, shared, storage or financial formula source was changed.

## Source guarantees

`packages/application/src/LedgerSnapshot.ts:readLedgerSnapshot` performs `listAccounts`, then separate collection reads via `Promise.all`, then transaction-tag reads; `Object.freeze` freezes the result only. It exposes no atomic transaction or temporal coherence certificate. The concrete repository implementations are `packages/database/src/indexeddb/IndexedDbLedgerRepository.ts`, `packages/database/src/sqlite/SqliteLedgerRepository.ts`, and `packages/database/src/in-memory/InMemoryLedgerRepository.ts`: their individual database transaction methods protect individual operations, but the shared `readLedgerSnapshot` contract does not establish one cross-collection snapshot. Therefore no backend is promoted to a universal verified-coherence source.

App evidence remains distinct: repository open, successful read, model derivation, `modelRevision`, `activeMutations`, and `financialLedgerStatus` unknown invalidation. `non-empty` means observed entities only. `modelRevision`/`activeMutations` provide local publication guards, not atomic ledger coherence.

## D1–D4 rectification

| Defect | Correction | Result |
|---|---|---|
| D1 read success certified trust | `coherence` is explicit evidence; successful/stable reads remain `snapshot: unverified` | PASS |
| D2 permissive ledger properties | discriminated `HomeLedgerState`; verified branch excludes `unknown` | PASS |
| D3 aggregate model availability | individual income, expense, savings, three KPI percentages, total expenses and categories | PASS |
| D4 insufficient tests | six focused tests cover unverified read, explicit coherence, unknown/failed, mutation/stale revision, independent signals and missing values | PASS |

## Adapter and consumer

Modified only `apps/web/src/dashboard/homeOperationalState.ts` and `.test.ts` (plus mandatory UI review). The pure adapter consumes evidence; it does not access storage, write data, add listeners, alter `appModels.ts`, App, repositories or shared UI. It is **RECTIFIED / IMPLEMENTED**, but **NOT INTEGRATED** into Dashboard because no production source currently demonstrates snapshot coherence. Offline Home indicator remains **SUSPENDED**.

The contract exposes individual `VerifiedValue<Money|number|category[]>`; unavailable branches carry only a reason. Category values retain stable ID, label, amount, percentage, order and Altre flag. Existing HOME-007 formulas and formatting are untouched.

## Gate matrix

| Gate/dependency | Evidence | Result |
|---|---|---|
| CP2 | prior approved evidence, no shared changes | PASS WITH RESERVATIONS |
| CP4 | adapter trust boundary corrected, UI integration lacks coherence source | BLOCKED |
| CP5 | prior evidence | PASS WITH RESERVATIONS |
| T024 | corrected contract and explicit coherence input | CONDITIONAL |
| T027/T008 | existing period/dependency evidence | unchanged |
| CP1 | no shared consumer changed | not triggered |
| T033 | adapter-only slice | PARTIAL; integration not authorized by evidence |
| Offline indicator | explicit user suspension | NOT IMPLEMENTED |

## Tests and regressions

Command: `node_modules\\.bin\\vitest.cmd run apps/web/src/dashboard/homeOperationalState.test.ts apps/web/src/dashboard/ExpenseChart.test.tsx apps/web/src/dashboard/buildDashboardViewModel.test.ts apps/web/src/dashboard/Dashboard.test.tsx apps/web/src/appModels.test.ts` — 5 files, **51 passed / 0 failed**, exit 0, 7.88 s.

Web TypeScript (`tsc -p apps/web/tsconfig.json` and node config): **PASS**. Vite/PWA build: **PASS**, existing chunk warning only. `git diff --check`: **PASS**. No browser runtime test; pnpm/Corepack and managed Chromium remain unavailable. Synthetic isolated data only.

## Commit and rollback

Application commit: `8d588099e9ba496b18102dcae380008b98a107fd` (`fix(home): separate operational availability from snapshot trust`), pushed to `origin/main`. Rollback is a dedicated revert of this commit; no reset or data rollback required.

## Residual authorizations and next step

HOME-013 is not fully integrated. Required next decision: provide or approve a separable production coherence source/adapter boundary, without changing shared repositories or `OfflineBanner`; then reassess CP4 and Dashboard integration. Passo 9.3 was not started. CP3, CP4, CP5 and R1–R6 remain open as previously documented.

