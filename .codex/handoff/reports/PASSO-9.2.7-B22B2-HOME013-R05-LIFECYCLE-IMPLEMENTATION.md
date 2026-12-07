# PASSO 9.2.7-B.2.2-B2 — R05 Lifecycle Implementation

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Starting HEAD: `bf3dac88c3a42837f0fa775a15d38b5f2b8088b5`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo preserved and excluded.

## Approved decisions

DEC-R05-01–04 are recorded as `APPROVED — EXPLICIT USER APPROVAL` in ADR 0024. The public
transactional read API is unchanged. The implementation uses logical invalidation, internal
IndexedDB generation/close guards and native readonly transaction atomicity.

## Implemented files

- `packages/database/src/indexeddb/IndexedDbLedgerRepository.ts`: internal generation capture,
  close detection and existing `ledger-changed`/`connection-closed` invalidation codes.
- `packages/database/src/indexeddb/IndexedDbTransactionalRead.test.ts`: close-before-read lifecycle
  assertion and retained R01–R05 coverage.

No domain, schema, dependency, lockfile, UI, snapshot, OPFS, Tauri, Local Hub or Cargo changes.

## Validation

- Targeted producer/database Vitest: **PASS — 3 files, 25 tests**.
- Database typecheck: **PASS**.
- Targeted ESLint: **PASS**.
- Targeted Prettier: **PASS**.
- `git diff --check`: **PASS** (known Cargo line-ending warning only).
- Context Sync and manifest are regenerated for the candidate.
- Full CI on the candidate SHA: **PENDING**; no prior SHA is reused as proof.

R05 remains `PARTIAL — SPECIFIC RESERVATIONS`: abort API is intentionally not introduced,
InMemory has no physical close, and real ledger replacement requires a future owner-level API.
