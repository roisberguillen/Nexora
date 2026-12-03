# PASSO 9.2.7-B — Backend Integration and Producer Hardening

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Source HEAD: `32c1f521c803eff913e984720a56a9e3993bb2ca`
- Main remains `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`.
- Cargo modification preserved and excluded.

## Changes

- Provenance is returned by the backend callback together with its batch, preventing evidence reuse across reads.
- Runtime validation rejects missing/non-array/extra collections and invalid identities before emitting provenance.
- Structured `TransactionalReadFailure` classifies invalidation and transaction failures; message parsing is no longer used.
- No adapter, schema, UI, Home, API or Local Hub integration was added because existing adapters do not expose a common verified cross-collection read boundary.

## Backend matrix

| Backend | Status | Evidence |
|---|---|---|
| In-memory | Implemented with reservations | Neutral callback contract and 19 producer tests; real repository adapter not wired |
| IndexedDB | Not implemented | Existing readonly transactions are private to repository methods; no producer boundary exposed |
| OPFS SQLite WASM | Not implemented | Existing transaction boundary is private; no safe public multi-collection reader |
| Tauri SQLite | Unsupported for this slice | Native transaction bridge exists, but producer integration would require an adapter contract decision |

## Verification

- Producer and contract tests: **19 passed**.
- Ledger-contracts typecheck: **PASS**.
- Prettier on producer files: **PASS**.
- Project manifest write/check: **PASS**.
- GitHub/remote verification: **BLOCKED locally by DNS/network resolution** (`github.com` unavailable).
- Official Corepack/pnpm and Windows desktop CI were not reproducible locally; no dependencies, lockfile, Cargo, or toolchain changed.

## Outcome

**B PASS WITH RESERVATIONS.** The producer hardening is complete, but B is not technically accepted: each persistent backend still needs a real integration slice and lifecycle/transaction evidence. No Home integration, T033/T036, CP4/CP8, merge, or release was started.
