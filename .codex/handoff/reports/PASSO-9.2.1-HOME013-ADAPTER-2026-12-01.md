# PASSO-9.2.1 — HOME-013 Adapter Handoff

## Baseline and governance

Initial baseline: `main` at `b404cd3de1ffcba7d0749a35bda1e6e9b8803b0b`, as requested. Pre-existing `apps/web/src-tauri/Cargo.toml` preserved and not staged. Router: `localized_bug`, profile `STANDARD`, low data risk, Node equivalent. Skills applied: router, context-sync, UI/testing governance and commit-and-push.

The 9.2 BLOCKED result was accepted. The user authorized a Home-only adapter, reuse of `modelRevision`, `activeMutations` and unknown invalidation, no shared changes, and suspension of the Home offline indicator.

## Evidence correction

`App.tsx` already owns `modelRevision` and `activeMutations`, increments revision before mutations, sets `financialLedgerStatus` to `unknown`, and publishes rereads only when the captured revision is current and active mutations are zero. Startup also has an active/revision guard and cleanup. This is reused conceptually; no second coordinator was added. `classifyFinancialLedger` remains unchanged: non-empty proves observed entities, not atomic integrity.

## Adapter implemented

Files:

- `apps/web/src/dashboard/homeOperationalState.ts`
- `apps/web/src/dashboard/homeOperationalState.test.ts`

The pure adapter consumes caller-provided evidence only. It does not access storage, write data, add listeners, alter shared contracts, or upgrade `unknown`. It derives repository/read/snapshot/classification, individual model availability, connectivity and synchronization status. During active mutation, stale revision, failed read, missing model or unknown classification, financial values are explicitly unavailable. It is **implemented but not integrated into Dashboard/App** because the current boundary cannot prove the required Home-only trust source without further authorization/design.

The Home indicator `Offline · Dati locali` remains **SUSPENDED**. `OfflineBanner.tsx` and shell are unchanged.

## Gate matrix

| Condition | Evidence | Result |
|---|---|---|
| CP2 | prior approved evidence | PASS WITH RESERVATIONS |
| CP4 | adapter exists, UI trust boundary not integrated | BLOCKED/SUSPENDED |
| CP5 | prior evidence | PASS WITH RESERVATIONS |
| T024 | corrected contract and adapter types | CONDITIONAL |
| T027 | existing period integration | no new change |
| T008 | existing dependency | no new change |
| T033 | Home adapter slice authorized | PARTIAL: adapter only |
| Offline indicator | explicit suspension | NOT IMPLEMENTED |

## Tests and build

Command: `node_modules\\.bin\\vitest.cmd run apps/web/src/dashboard/homeOperationalState.test.ts apps/web/src/dashboard/ExpenseChart.test.tsx apps/web/src/dashboard/buildDashboardViewModel.test.ts apps/web/src/dashboard/Dashboard.test.tsx apps/web/src/appModels.test.ts` — 5 files, **50 passed / 0 failed**, exit 0, 9.49 s, synthetic data.

Command: web TypeScript projects (`tsc -p tsconfig.json`, `tsc -p tsconfig.node.json`) — **PASS**. Vite production/PWA build — **PASS**, existing chunk-size warning only. `git diff --check` — PASS. No browser suite was run; pnpm/Corepack and managed Chromium remain unavailable.

## Slice quality gates

| Slice | Result | Rollback |
|---|---|---|
| pure Home adapter | PASS WITH RESERVATIONS | revert dedicated commit |
| adapter tests | PASS | revert test with adapter |
| Home UI integration | BLOCKED | not changed |
| financial trust | PASS for conservative adapter behavior; integration pending | no data mutation |
| lifecycle | PASS for supplied guards; App wiring not changed | revert adapter |
| offline indicator | NOT IMPLEMENTED by decision | none |
| cross-surface compatibility | PASS: no shared/other surface files changed | revert dedicated commit |

Application commit: `7772934e71315b7de0b0b8987bd3092b39435072` (`feat(home): add conservative operational state adapter`), pushed to `origin/main`.

## Residuals and next step

HOME-013 is **not fully implemented**. T033 remains partial, CP4 remains suspended, CP3 and HOME-007 retain runtime reservations, and Passo 9.3 was not started. Next decision required: approve a separable Home integration boundary that can supply verified repository/read/snapshot evidence without modifying shared shell or `OfflineBanner`.

