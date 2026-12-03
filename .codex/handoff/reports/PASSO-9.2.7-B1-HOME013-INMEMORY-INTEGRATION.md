# PASSO 9.2.7-B.1 — In-memory Transactional Backend

## Result

**B.1 IMPLEMENTED AND VERIFIED** on `codex/home013-b-backend-producer`.

The real `InMemoryLedgerRepository` now exposes a scoped transactional producer built from a synchronous snapshot of its internal maps. Each read receives a distinct identity and evidence; collections are copied into detached arrays, so later repository mutations cannot alter a returned batch. No persistence capability is claimed.

## Files and verification

- `packages/database/src/in-memory/createInMemoryTransactionalReadPort.ts`
- `packages/database/src/in-memory/InMemoryLedgerRepository.ts`
- `packages/database/src/in-memory/createInMemoryTransactionalReadPort.test.ts`
- `packages/ledger-contracts/src/TransactionalReadProducer.ts`

Checks: database typecheck PASS; real in-memory integration tests PASS (2/2); producer contract tests remain PASS (19/19); Prettier and manifest checks are required before publication.

## Scope and reservations

Validated: single and multi-collection empty reads, distinct read identities, ledger identity, detached batch shape and legacy repository compatibility. IndexedDB, OPFS and Tauri remain unimplemented and are not approved by this slice. Concurrent writes are serialized by the synchronous in-memory snapshot boundary; lifecycle close does not apply to this backend.

Cargo remains untracked from this slice and excluded. No Home/App/Dashboard, schema, formulas, backup, sync, Local Hub, merge or release changes were made.
