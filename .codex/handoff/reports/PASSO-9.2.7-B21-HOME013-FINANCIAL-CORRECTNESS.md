# PASSO 9.2.7-B.2.1 — Financial Mapping and Transactional Correctness

## Result

**BLOCKED — SPECIFIC ARCHITECTURAL DECISION REQUIRED**.

The current IndexedDB producer reads raw object-store records. This is not conformant with `LedgerCollectionMap` and cannot be corrected safely with casts or duplicate mappers. The producer must reuse the repository's existing record/domain conversion functions and apply the established trash/transfer semantics inside the same readonly transaction.

## Blocking decisions

1. `packages/database` currently imports `@nexora/ledger-contracts` through a relative source path for the in-memory adapter. A conformant implementation requires declaring the workspace dependency in `packages/database/package.json` and updating the lockfile with the repository's official package-manager workflow. That dependency/lockfile change is explicitly outside the present authorization.
2. The IndexedDB producer needs a shared, package-safe mapper boundary for all nine collections. Existing mapper functions are file-local; exporting or relocating them changes the shared adapter surface and requires architectural review before implementation.

## Evidence

- Existing `listTransactions`, `listTransfers`, and `listAllTransactionSplits` implement authoritative trash and relationship semantics that the producer must match.
- Current producer test evidence is limited to empty stores; no financial mapping claim is made.
- No code, schema, formula, API, snapshot, Home, or Cargo changes were made in this mandate.

## Required authorization before continuation

Approve the exact workspace dependency/lockfile update and the mapper extraction/export boundary. Then implement non-empty synthetic fixtures covering Money/minor units, transfers/fees, splits, trash, budgets, loans, investments and recurring rules, followed by fake-indexeddb and real-browser evidence.

Status remains **VALIDATION PENDING** until those decisions and tests are completed.
