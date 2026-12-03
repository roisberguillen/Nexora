# PASSO 9.2.7-B — HOME-013 Backend Transactional Producer

## Baseline and routing

- Repository: `roisberguillen/Nexora`
- Source baseline: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Branch: `codex/home013-b-backend-producer`
- Router: `STANDARD`, category `localized_bug`, low data risk; no switch required.
- Pre-existing `apps/web/src-tauri/Cargo.toml` modification preserved and excluded.

## Implementation

Added `createTransactionalReadPort` in `packages/ledger-contracts`. The producer accepts only a backend-owned atomic reader and verified evidence. It validates non-empty, unique, known scopes and `historicalDataRequired: true`; missing collections fail closed as `scope-incomplete`. It emits batch/provenance only for coherent reads and classifies invalidation/failure signals without stale or partial fallback.

No Home, App, Dashboard, adapter, persistence, schema, API, ledger, formula, Local Hub or UI files were changed.

## Backend capability matrix

| Backend | Producer integration | Evidence |
|---|---|---|
| In-memory | Reader contract covered by producer tests | Atomic callback boundary supplied by caller; no persistence claims |
| OPFS SQLite WASM | Not wired in this slice | Existing adapter has transactions, but no public cross-collection read port was changed |
| IndexedDB | Not wired in this slice | Existing adapter has readonly transactions, but no public cross-collection read port was changed |
| Tauri SQLite | Not wired in this slice | Native transaction bridge remains adapter-owned |

## Verification

- `node_modules/.bin/vitest.cmd run --root . packages/ledger-contracts/src/TransactionalReadPort.test.ts packages/ledger-contracts/src/TransactionalReadProducer.test.ts` — PASS, 2 files / 19 tests.
- `node_modules/.bin/tsc.cmd -p packages/ledger-contracts/tsconfig.json --noEmit` — PASS.
- `git diff --check` — PASS (pre-existing Cargo warning only).
- Official `corepack pnpm` commands were unavailable because Corepack attempted `registry.npmjs.org` and failed with `ENOTFOUND`; no dependency or lockfile changes were made.

## Reservations and acceptance

Status: **B VALIDATION PENDING**. The neutral producer implementation is complete, but technical acceptance requires real integration tests for each backend that claims support, including transaction/lifecycle, identity, historical completeness, concurrent-write, close, and failure evidence. No HOME-013 or CP gate is closed by this report. The next authorized activity must validate or explicitly mark each persistent backend unsupported; it must not integrate the producer into Home.

## Working tree and publication

The Cargo modification was not staged. This report and the scoped producer files are the only intended changes for this branch. Project manifest regeneration is deferred until the final documentation set is stable, per handoff governance.
