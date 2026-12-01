# PASSO-9.2.3 — HOME-013 Coherence Architecture

Status: **PROPOSAL — NOT APPROVED / NOT IMPLEMENTED**. Facts, inferences and proposals are labelled below. No shared source was changed.

## Problem and verified facts

Fact: `packages/application/src/LedgerSnapshot.ts:readLedgerSnapshot` reads accounts separately, then collections with `Promise.all`, then transaction tags, and returns `Object.freeze`. Fact: freeze is immutability of the returned object, not snapshot isolation. Fact: `App.tsx` guards publication with `modelRevision` and `activeMutations`, but those are local publication guards, not cross-backend write exclusion. Fact: `appModels.ts` classifies observed entities and can prove empty only through `hasFinancialEntities() === false`; non-empty does not prove atomic coherence.

## Cross-backend matrix

| Backend | Concrete repository/driver | Transaction/concurrency guarantee | Cross-collection/cross-context limit | Home usability |
|---|---|---|---|---|
| OPFS/SQLite-WASM | `SqliteLedgerRepository.ts`, SQLite WASM connection | SQLite transactions protect an explicit transaction; snapshot read is not wrapped by `readLedgerSnapshot` | no common transaction across the separate list calls; worker/process boundary not exposed as revision | usable for local read, not universal coherence |
| IndexedDB | `IndexedDbLedgerRepository.ts`, IDB database transactions | IDB transaction can atomically cover selected stores; repository methods may open separate transactions | `readLedgerSnapshot` does not request one transaction over all stores; cross-tab writes can interleave | candidate if repository supplies one read transaction |
| Tauri/SQLite | `SqliteLedgerRepository.ts` via native SQLite backend | native SQLite transaction semantics for explicit transaction | current shared snapshot API does not expose a single read transaction or cross-process revision | candidate with repository API extension |
| In-memory | `InMemoryLedgerRepository.ts` | synchronous test state, no production concurrency | no persistence or cross-context guarantee | test fixture only |

These are source-level boundaries, not claims that a backend is corrupt. A universal verified snapshot requires a repository contract that all production backends implement.

## Alternatives

| Option | Correctness | Shared impact | Risk/performance | Decision |
|---|---|---|---|---|
| A. repository read transaction | strongest, explicit scope | shared application/repository API | implementation and migration risk; one bounded read | recommended |
| B. before/after revision | only valid if every write participates in same revision | shared write protocol | cannot prove absence if writes bypass revision | reject as sole proof |
| C. Home dependency snapshot | smaller scope, only required collections | shared repository read API | lower cost, still backend work | viable fallback |
| D. retain limitation | no code risk | none | Home remains conservative/unverified | temporary fallback |

## Recommended proposal

Add an additive repository capability, not yet implemented: `readHomeFinancialSnapshot()` returning a Home-scoped snapshot plus provenance `{ source, ledgerId, generation, revision, scope }`, where the repository guarantees one read transaction (IDB stores or SQLite transaction) over accounts, transactions, splits, transfers, categories and required financial dependencies. On unsupported backends it returns an explicit unsupported/unverified result, never a false verified result. `App.tsx` continues to use `modelRevision`/`activeMutations` around publication; the adapter consumes the repository provenance and rejects obsolete generations. No persistent revision or new storage key is required by this proposal.

## Consumers and compatibility

Current `readLedgerSnapshot` is consumed by `appModels.ts` during startup and rereads; all other surfaces consume `AppModels`. A future additive capability can be Home-only at first. Movimenti, Analisi, Conti, Budget, Diario, Prestiti, Investimenti, import, backup, restore and legacy APIs remain unchanged. `OfflineBanner`, shell and Local Hub are outside the proposal.

## Concurrency and lifecycle

The repository transaction must cover local writes occurring during the read; cross-tab/process writes must serialize through the same backend transaction semantics or return unverified. Import, restore, ledger switch and connection close abort the read. App-level revision/active-mutation guards reject obsolete results before publication. Coherence, accounting integrity and freshness remain separate claims.

## Future slices, tests and rollback

1. Shared repository capability (CP1, explicit shared authorization): backend unit/concurrency tests; rollback by reverting additive API and adapters.
2. Application bridge (T024/CP4): adapter provenance mapping; contract tests; rollback bridge only.
3. Home integration (T033): Dashboard states and individual values; component/E2E tests; rollback Home files.
4. Browser/offline indicator remains a separate suspended decision; no `OfflineBanner` change included.

Required decisions: choose A or C, approve CP1 for shared work, then reassess T024/CP4 and separately authorize T033 integration. This dossier is not an implementation approval.

