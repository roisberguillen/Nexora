# PASSO 9.2.7-B.2.2-B1 — R05 Architectural Decision and Evidence Reconciliation

## Baseline and CI diagnosis

- Branch: `codex/home013-b-backend-producer`
- HEAD: `648234d8e2866f9bb0e6662effb8f73b4d731535`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Working tree exception: pre-existing `apps/web/src-tauri/Cargo.toml`, preserved and excluded.
- CI A4 run `47900030890`: `STARTUP_FAILURE`; no reliable job log was available to identify a
  more specific cause. No PASS is inferred from older runs.

## Evidence reconciliation

The R05 test named `keeps a concurrent write outside the completed transactional snapshot` writes
after the first `read()` has completed. It verifies stability of a completed snapshot and visibility
of the update to a subsequent read; it does not prove overlap with an in-flight read. Renaming an
account is not ledger replacement: neither backend exposes a runtime ledger-swap API.

| Scenario | InMemory | IndexedDB | Classification |
|---|---|---|---|
| Abort before/during read | no cancellation hook | no cancellation hook | NOT APPLICABLE |
| Close during read | no deterministic in-flight close hook | no deterministic in-flight close hook | BLOCKED |
| Ledger replacement | no generation-swap API | no generation-swap API | PARTIAL |
| Concurrent writes | post-read snapshot isolation | post-read snapshot isolation | PARTIAL |

## Proposed decisions — not approved

### DEC-R05-01 — Abort

**Status: PROPOSED — NOT APPROVED.** The current public request has no `AbortSignal` or cancellation
token. Alternatives are (a) extend the shared contract with cancellation, or (b) keep invalidation
as the only supported safety mechanism. Recommendation: retain the current contract until a
cross-backend API decision is approved. Extending it would affect InMemory, IndexedDB, OPFS and
Tauri adapters. Validation requires controlled cancellation tests proving no partial batch is
published. Risk: adding an optional API without adapter parity creates false guarantees. Rollback:
revert the contract and adapter changes.

### DEC-R05-02 — Close

**Status: PROPOSED — NOT APPROVED.** A requested close during a read must resolve as
`invalidated(connection-closed)` or `failed`, never `coherent`; currently no deterministic in-flight
close hook exists. Recommendation: add a test-only barrier at the backend transaction boundary
only after approval. Compatibility impact is adapter-specific and must preserve IndexedDB readonly
transaction semantics. Validation must use a controlled barrier, not timing sleeps. Risk: closing a
connection outside the transaction boundary can create false positives. Rollback is removal of the
barrier and tests.

### DEC-R05-03 — Ledger replacement

**Status: PROPOSED — NOT APPROVED.** `ledgerIdentity` identifies the port, but no runtime generation
or replacement API exists. Alternatives are (a) monotonic `ledgerGeneration`, or (b) an identity
token checked before and after the backend read. Recommendation: adopt one shared generation
contract before implementing replacement tests. Compatibility requires all future OPFS/Tauri ports
to provide the same evidence. Validation must prove that a result from generation N cannot be
returned for generation N+1. Risk: stale identity attribution could mix ledgers. Rollback is
reverting generation checks and associated tests.

### DEC-R05-04 — Concurrent writes

**Status: PROPOSED — NOT APPROVED.** InMemory reads synchronously; IndexedDB reads through one
readonly transaction. Existing tests prove only post-read snapshot stability, not overlap with an
in-flight read. Recommendation: introduce deterministic backend barriers and verify either atomic
snapshot completion or explicit invalidation. Compatibility must preserve serial repository writes
and financial invariants. Validation requires controlled overlap, no arbitrary timeout. Risk: a
test that only schedules a later write can be mistaken for concurrency. Rollback is removal of the
barrier-based test harness.

## Outcome

`R05 PARTIAL — SPECIFIC RESERVATIONS`.

This document records proposals only. No decision is approved, no production code was changed, and
R06/R07 are not authorized.
