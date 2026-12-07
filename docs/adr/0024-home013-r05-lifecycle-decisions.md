# ADR 0024 — HOME-013 R05 lifecycle decisions

Status: **APPROVED — EXPLICIT USER APPROVAL**  
Source: explicit user approval in the project conversation, 7 December 2026.

## Scope

This decision applies only to the HOME-013 transactional read lifecycle for the InMemory and
IndexedDB adapters. It does not authorize OPFS, Tauri, Local Hub, backup, synchronization, UI or
financial-domain changes.

## DEC-R05-01 — Logical invalidation

Retain the public `NeutralTransactionalReadPort`/`read()` API and use logical invalidation. An
invalidated result must not expose a batch or provenance. No public `AbortSignal` or new error code
is introduced.

## DEC-R05-02 — Connection close

IndexedDB closes are distinguished from successful transaction completion. A read that observes a
closed connection after its transaction boundary returns `invalidated(connection-closed)`; a
transaction completed before close remains a valid snapshot. InMemory has no physical connection
and therefore has no synthetic close behavior.

## DEC-R05-03 — Ledger identity and generation

Lifecycle state is owned internally by the adapter. A read captures its generation before entering
the transaction and verifies it before returning. A changed generation must produce
`invalidated(ledger-changed)`. Public provenance and consumer signatures remain unchanged.

## DEC-R05-04 — Atomicity and concurrency

InMemory preserves synchronous collection acquisition. IndexedDB preserves one readonly
transaction for all requested collections. Deterministic lifecycle tests must prove coherent
snapshots or invalidation at supported boundaries; arbitrary timing sleeps are prohibited.

## Compatibility, validation and rollback

The decisions preserve existing consumer APIs, Money/BigInt invariants and future OPFS/Tauri
compatibility by reusing existing invalidation codes. Validation consists of producer tests,
InMemory/IndexedDB lifecycle tests, R01–R04 regressions, typecheck, lint, format, build, Context
Sync and manifest checks. Rollback is a conventional revert of the adapter guard, tests and this
ADR; no data migration is involved.
