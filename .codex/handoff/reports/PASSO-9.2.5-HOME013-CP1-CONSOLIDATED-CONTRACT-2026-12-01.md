# PASSO-9.2.5 — HOME-013 CP1 Consolidated Contract

Status: **READY FOR USER REVIEW — NOT APPROVED / NOT IMPLEMENTED**.

## Decisions and financial perimeter

The approved A+C direction is retained: reuse existing backend transaction capabilities and define an additive Home-scoped snapshot. `readLedgerSnapshot` and all legacy consumers remain unchanged. The Home financial perimeter is derived from `buildDashboardViewModel.ts`: transactions/transfers/splits/categories for current and previous periods; accounts for currency and balance context; investment positions for investment KPI; budgets/categories/splits for month status; recurring rules for upcoming expenses; loans for loan balance; all other collections are excluded unless a displayed Home field requires them.

| Representation | Existing source/field | Required collections | Time/currency | Consumer/condition |
|---|---|---|---|---|
| Entrate/Uscite | `summarizeCashFlow` | transactions, transfers, splits | selected period/currency | Dashboard, complete relevant read |
| Risparmi | cash-flow net | same | selected period | income+expense available |
| savingRatePercent | savings/income | same | selected period | income positive and verified |
| investmentGainLossPercent | gainLoss/costBasis | investment positions | compatible currency | cost basis positive |
| expenseTrend.differencePercent | current−previous / previous | transactions/transfers | two periods | previous positive |
| Total expenses | category expense aggregation | transactions/splits/categories | selected period | complete category scope |
| Top 3 + Altre/category % | BigInt category ratio | transactions/splits/categories | selected period | positive verified denominator |
| Budget/month status | budget summary | budgets, categories, transactions, splits | selected period | budget data available |
| Loan balance | remaining principal | loans | current currency | compatible loan values |
| Upcoming expenses | recurring rules | recurring rules | today/currency | rules available |
| Availability/net worth/activity | account balance/activity helpers | accounts, transactions, transfers | ledger/current currency | complete relation set |

An empty Home period is not an empty ledger. A limited snapshot cannot certify absence outside its scope.

## Existing capabilities and reuse matrix

| Capability | File/symbol | Guarantee/evidence | Limit | Reuse | Minimum change/test |
|---|---|---|---|---|---|
| SQLite transaction | `packages/database/src/sqlite/SqliteDatabase.ts:runInTransaction` | same database connection transaction | caller must keep all calls inside callback | REUSABLE WITH RESERVATIONS | Home read callback/parity |
| SQLite serialization | `SqliteLedgerRepository.ts:operationTail`, `runAtomically` | serializes repository operations | not cross-process by itself | REUSABLE BY SOURCE | concurrency/close tests |
| IndexedDB transaction | `IndexedDbLedgerRepository.ts:withTransaction` | one readonly transaction over supplied stores; IDB completion/abort | list methods open separate transactions; async auto-close risk | REQUIRES EXTENSION | internal transaction helper |
| IndexedDB scheduling | `operationTail`, `enqueue`, `performDatabaseOperation` | serializes this repository instance | cross-tab writes not globally serialized | REUSABLE WITH RESERVATIONS | two-context tests |
| IndexedDB empty proof | `hasFinancialEntities` | one readonly transaction over financial stores | proves only listed stores | REUSABLE BY SOURCE | empty/period distinction |
| Tauri transaction | `packages/database-tauri/src/TauriSqliteDatabase.ts:runInTransaction`, `TauriTransactionDatabase` | transactionId, select/execute, commit/rollback over native connection | native command lifecycle and close need runtime proof | REUSABLE WITH RESERVATIONS | IPC transaction tests |
| In-memory atomicity | `InMemoryLedgerRepository.runAtomically` | deterministic test atomicity | no production concurrency | REUSABLE TEST DOUBLE | parity fixtures only |

Static source evidence does not replace runtime validation. No universal cross-tab/process guarantee is claimed.

## Candidate API (additive, persistence/application boundary)

```ts
interface HomeFinancialSnapshotRequest { readonly ledgerId: string; readonly period: string; readonly previousPeriod: string; readonly currency: string; readonly requestKey: string; }
interface HomeSnapshotScope { readonly collections: readonly ("accounts" | "transactions" | "transfers" | "transaction_splits" | "categories" | "investment_positions")[]; readonly currentPeriod: string; readonly previousPeriod: string; readonly currency: string; }
interface HomeSnapshotProvenance { readonly source: "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory"; readonly ledgerIdentity: string; readonly readIdentity: string; readonly scope: HomeSnapshotScope; readonly applicationRevision?: number; }
interface HomeFinancialSnapshot { readonly accounts: readonly Account[]; readonly transactions: readonly Transaction[]; readonly transfers: readonly Transfer[]; readonly transactionSplits: readonly TransactionSplit[]; readonly categories: readonly Category[]; readonly investmentPositions: readonly InvestmentPosition[]; }
type HomeFinancialSnapshotResult =
  | { readonly status: "coherent"; readonly snapshot: HomeFinancialSnapshot; readonly provenance: HomeSnapshotProvenance }
  | { readonly status: "unsupported"; readonly reason: "capability-missing" | "scope-incomplete" }
  | { readonly status: "invalidated"; readonly reason: "write-during-read" | "ledger-changed" | "connection-closed" | "request-obsolete" }
  | { readonly status: "failed"; readonly code: "read-failed" | "transaction-failed" };
interface HomeFinancialSnapshotCapability { readHomeFinancialSnapshot(request: HomeFinancialSnapshotRequest): Promise<HomeFinancialSnapshotResult>; }
```

`Account`, `Transaction`, `Transfer`, `TransactionSplit`, `Category`, `InvestmentPosition` are existing domain types. The capability is optional; absent capability returns `unsupported`, never a certified fallback. `ledgerIdentity` is produced by the opened ledger owner, not caller-supplied proof; `readIdentity` is per execution; `requestKey` is ephemeral; application revision is a publication guard only.

## Lifecycle and invalidation

Future sequence: identify ledger → capture model revision → open backend transaction → read exact Home scope → commit/complete → emit provenance → derive Home model → recheck revision/active mutations → publish. Errors abort/rollback; unsupported scope never publishes coherent; close, restore, ledger switch, period/currency change and cross-context write invalidate the request. Existing `modelRevision` and `activeMutations` remain the application guard; no persistent revision is introduced.

## Consumer inventory and CP1 boundary

| File/symbol | Current consumer | Future change | Impact/rollback |
|---|---|---|---|
| `packages/application/src/LedgerSnapshot.ts:readLedgerSnapshot` | `apps/web/src/appModels.ts` startup/reread | unchanged | zero legacy impact; revert additive capability |
| `packages/database/src/sqlite/SqliteDatabase.ts` | SQLite repository | optional capability implementation | backend tests/revert |
| `packages/database/src/indexeddb/IndexedDbLedgerRepository.ts` | browser repository | helper using one transaction | IDB parity/rollback helper |
| `packages/database-tauri/src/TauriSqliteDatabase.ts` | Tauri repository | reuse existing transaction protocol | IPC tests/revert adapter |
| `packages/database/src/in-memory/InMemoryLedgerRepository.ts` | tests | deterministic double | test-only rollback |
| `apps/web/src/dashboard/homeOperationalState.ts` | currently no production consumer | future provenance bridge | CP4/T033; revert adapter integration |
| `Dashboard.tsx`, `App.tsx` | Home route | future only | separate T033 approval |
| other pages/startup/import/backup | existing APIs | no change | regression suites |

## Future slices, tests and rollback

1. Additive capability contract (CP1): type/export compatibility; rollback additive files.
2. SQLite/OPFS callback transaction: same connection, commit/rollback/close tests; revert backend adapter.
3. IndexedDB multi-store readonly helper: completion/abort/auto-close/cross-tab tests; revert helper.
4. Tauri protocol reuse: transactionId/connection/IPC/rollback tests; no Rust change unless a demonstrated protocol gap.
5. In-memory parity fixture: deterministic results only; test rollback.
6. Cross-backend parity and concurrency: same synthetic ledger, Money/BigInt exactness, legacy consumer regression.
7. Home bridge and adapter residuals: provenance, dependencies, A01–A18, CP4/T033 approval required.
8. Dashboard integration and T036 evidence: Home-only, accessible states; rollback Home files.

No tests in this plan are claimed executed. Performance measurement will record transaction duration, query count, memory, startup/update latency and write waiting; no thresholds are invented. No schema, storage key, backup format, identifier or API reset is permitted.

## Adapter residuals and R01–R10 reconciliation

| ID | Source/evidence | Result | Reservation |
|---|---|---|---|
| R01 financial perimeter | view-model inventory | PASS WITH RESERVATIONS | future snapshot scope |
| R02 SQLite/OPFS reuse | `runInTransaction`, `operationTail` | REUSABLE WITH RESERVATIONS | runtime/connection proof |
| R03 IndexedDB reuse | `withTransaction`, `operationTail` | REQUIRES EXTENSION | one helper transaction |
| R04 Tauri reuse | transactionId protocol/tests | REUSABLE WITH RESERVATIONS | native runtime proof |
| R05 cross-tab invalidation | App local guards; no universal event | PARTIAL | backend coordination needed |
| R06 API ownership/types | persistence boundary proposal | PASS PROPOSAL | CP1 decision |
| R07 provenance | candidate fields/source-owned | PASS PROPOSAL | producer implementation |
| R08 consumers/files | repository/application/Home inventory | PASS | CP1 scope review |
| R09 tests/rollback | slice plan | PASS PROPOSAL | no execution yet |
| R10 CP1 readiness | complete dossier and decisions | READY FOR USER REVIEW | not approval |

Residual adapter work (dependency-aware savings/KPIs/categories, denominator and empty-period rules, provenance nesting and negative assertions) is transferred to the future definitive source connection. `homeOperationalState.ts` is not modified here.

## Decisions requested

Approve CP1 for the additive capability at the persistence/application boundary; approve the per-backend slice order; approve optional unsupported semantics; then reassess CP4. T033, Dashboard integration and OfflineBanner remain separate decisions.

