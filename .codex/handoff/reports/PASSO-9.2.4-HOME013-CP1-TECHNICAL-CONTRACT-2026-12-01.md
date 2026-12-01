# PASSO-9.2.4 — HOME-013 CP1 Technical Contract

Status: **DOCUMENTAL PROPOSAL — CP1/CP4 NOT APPROVED; NO IMPLEMENTATION**.

## Approved direction and facts

Approved direction is A+C: an additive backend transaction capability limited to Home financial dependencies, preserving `readLedgerSnapshot`, legacy APIs, schema, storage keys and other surfaces. Verified facts: `buildDashboardViewModel.ts` derives KPI values from `Money` minor units; `LedgerSnapshot.ts` performs separate reads and `Object.freeze` is not isolation; App guards publication with `modelRevision`/`activeMutations`; no universal coherence certificate exists today.

## Financial dependency inventory

| Representation | Existing formula/source | Entities/collections | Period/currency | Availability | Consumer |
|---|---|---|---|---|---|
| Entrate | cash-flow income in `buildDashboardViewModel` | transactions, transfers | selected period/EUR | verified snapshot | Dashboard KPI |
| Uscite | cash-flow expense | transactions, transfers, splits | selected period/EUR | verified snapshot | Dashboard KPI |
| Risparmi | income − expense | same as above | selected period/EUR | both inputs | Dashboard KPI |
| savingRatePercent | savings / income, income > 0 | income, expense | selected period | valid denominator | Dashboard |
| investmentGainLossPercent | gainLoss / costBasis, cost > 0 | investment positions | current compatible currency | valid cost basis | Dashboard |
| expenseTrend.differencePercent | (current−previous) / previous | transactions/transfers | current + previous periods | previous > 0 | Dashboard |
| Total expenses | expense aggregation | transactions, transfers, splits | selected period/currency | complete relevant rows | ExpenseChart |
| Top 3 + Altre | category aggregation/ranking | transactions, splits, categories | selected period/currency | complete rows | Bar/Pie/table |
| Category % | category amount / total, BigInt half-up | same + total | selected period/currency | verified positive total | Bar/Pie/table |

Accounts are required for balances/net worth but not category expense totals; budgets/loans/allocations/recurring data are excluded from this Home snapshot unless a future KPI explicitly consumes them. Investment positions are included only for the investment KPI.

## Minimum Home snapshot

Required relational scope: transactions + transfer legs, transaction splits, categories, accounts only where currency/period eligibility is needed, and investment positions for the investment KPI. Current and previous period transaction dependencies are required for trend. The snapshot can classify its included scope; it must not certify absence of entities outside that scope or confuse an empty period with an empty ledger.

Coherence levels remain separate: transaction isolation, accounting integrity, completeness of the requested scope, freshness at publication, and trust of each derived representation.

## Cross-backend feasibility

| Backend | Concrete path/driver | Effective guarantee today | Candidate boundary | Feasibility |
|---|---|---|---|---|
| OPFS/SQLite-WASM | `packages/database/src/sqlite/SqliteLedgerRepository.ts` / SQLite WASM connection | explicit SQL transactions are possible; current list methods are not one shared read transaction | one connection + read transaction over Home tables | REQUIRES DESIGN CHANGE |
| IndexedDB | `packages/database/src/indexeddb/IndexedDbLedgerRepository.ts` / IDB | one readonly transaction can span stores, but current list methods open their own operations; auto-close risks async gaps | internal transaction helper with all requests scheduled in one tx | REQUIRES DESIGN CHANGE |
| Tauri/SQLite | same SQLite repository/native adapter boundary | SQL transaction semantics depend on same connection; current interface does not expose it | native transaction capability behind additive repository API | REQUIRES DESIGN CHANGE |
| In-memory | `InMemoryLedgerRepository.ts` | deterministic test state, no production concurrency | test double for contract behavior only | VERIFIED BY SOURCE (test only) |

No backend is currently universally verified by the shared snapshot API. Runtime validation is required after any implementation.

## Candidate API and errors

Owner package: `packages/domain`/`packages/database` repository contract (exact package boundary requires CP1 approval; React/UI dependencies forbidden).

```ts
interface HomeFinancialSnapshotRequest { readonly ledgerId: string; readonly period: string; readonly previousPeriod: string; readonly currency: string; }
interface HomeFinancialSnapshotProvenance { readonly source: "indexeddb" | "sqlite-wasm" | "tauri-sqlite" | "in-memory"; readonly ledgerId: string; readonly generation: string; readonly revision?: string; readonly scope: "home-financial"; }
type HomeFinancialSnapshotResult =
  | { readonly status: "coherent"; readonly snapshot: HomeFinancialSnapshot; readonly provenance: HomeFinancialSnapshotProvenance }
  | { readonly status: "unsupported"; readonly reason: "backend-capability-missing" | "scope-incomplete" }
  | { readonly status: "invalidated"; readonly reason: "write-during-read" | "ledger-changed" | "connection-closed" }
  | { readonly status: "failed"; readonly code: "read-failed" | "transaction-failed" };
interface HomeFinancialSnapshot { readonly accounts: readonly Account[]; readonly transactions: readonly Transaction[]; readonly transfers: readonly Transfer[]; readonly splits: readonly TransactionSplit[]; readonly categories: readonly Category[]; readonly investmentPositions: readonly InvestmentPosition[]; }
interface HomeFinancialSnapshotCapability { readHomeFinancialSnapshot(request: HomeFinancialSnapshotRequest): Promise<HomeFinancialSnapshotResult>; }
```

The capability is optional and additive. `readLedgerSnapshot` remains unchanged; no fallback upgrades an ordinary read to coherent. `generation` identifies the read execution, not a persisted database revision. `revision` is the application publication revision when available, never a new storage key.

## Lifecycle and concurrency

| Event | Backend guarantee | Snapshot effect | Invalidation/publication | Future test |
|---|---|---|---|---|
| write before read | transaction sees committed state | new coherent read | current revision guard | read-after-write |
| write during read | isolation or conflict result | coherent old snapshot or invalidated | reject invalidated result | concurrent write |
| write after read | snapshot remains coherent but may be stale | publish only if app revision current | modelRevision check | stale publication |
| cross-tab write | backend transaction/IDB version event | invalidate/re-read | active mutation/cross-context signal | two tabs |
| import | same repository protocol | read waits/conflicts | invalidated on commit | import race |
| restore | ledger identity changes | reject old ledger | ledgerId guard | restore race |
| ledger switch | identity mismatch | discard | request identity guard | switch race |
| currency/period change | same snapshot scope changes | new request | request key guard | selector race |
| connection close | transaction abort | failed/invalidated | no publication | close during read |
| query error | rollback/abort | failed | unavailable | injected error |
| obsolete async result | app revision mismatch | discard | `modelRevision`/activeMutations | delayed promise |

Future sequence: identify ledger → capture app revision → open backend transaction → read scope → commit/close → emit provenance → derive model → recheck revision/mutations → adapter → Dashboard. No implementation here.

## Consumer and CP1 inventory

| File/symbol | Current consumer | Proposed impact | Compatibility/test/rollback |
|---|---|---|---|
| `packages/application/src/LedgerSnapshot.ts:readLedgerSnapshot` | `apps/web/src/appModels.ts` startup/reread | unchanged; optional capability sibling | existing tests + revert additive API |
| repository implementations | appModels/application | each backend adds capability only after CP1 | backend parity/concurrency tests |
| `apps/web/src/dashboard/homeOperationalState.ts` | no production consumer yet | consume provenance later | adapter tests/revert adapter integration |
| `Dashboard.tsx` | App Home branch | future integration only | component/E2E/rollback Home files |
| other pages/startup/import/backup | existing APIs | no change planned | regression suite required |

CP1 scope is the shared repository capability only, not generic shell/UI. T003/T005/T006/T007/T039 must be reviewed for package ownership, API compatibility, tests and rollback. CP4 remains a separate Home mapping gate.

## Future slices and acceptance

1. Additive capability contract (CP1): types/errors, compile compatibility, revert additive files.
2. OPFS/SQLite-WASM implementation: same connection/read transaction, transaction/rollback tests.
3. IndexedDB implementation: one readonly multi-store transaction, auto-close and cross-tab tests.
4. Tauri/SQLite implementation: same-connection transaction, native error/close tests.
5. In-memory parity double: deterministic conflict fixtures only.
6. Cross-backend parity/concurrency: same fixture, Money/BigInt exactness, API legacy regression.
7. Home adapter provenance bridge (CP4/T033): no fallback certification.
8. Dashboard integration and T036 evidence: Home-only, accessible states.

Performance is measured after implementation (transaction duration, query count, memory, startup/update latency); no approved thresholds are invented. Rollback is revert-only for additive code; no schema, storage key, backup, `.nexora` format or data reset changes are permitted.

## Adapter residuals transferred

Future source connection must supply dependency-aware availability for savings, KPI ratios, category amount/percentage pairs, valid denominators, empty ledger vs empty period, empty-period KPI behavior and complete A01–A18 negative assertions. `homeOperationalState.ts` is not modified in this step.

## Decision requests

1. Approve CP1 scope for an additive repository capability owned by the persistence/application boundary.
2. Choose transaction implementation sequence for OPFS/SQLite-WASM, IndexedDB and Tauri/SQLite.
3. Approve whether `HomeFinancialSnapshotCapability` may be optional with explicit unsupported results.
4. After CP1 evidence, reassess CP4; T033 and Dashboard integration remain separate approvals.

