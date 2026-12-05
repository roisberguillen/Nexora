# PASSO 9.2.7-B.2.2-A1 — R03/R04 Verification

## Baseline

- Local branch: `codex/home013-b-backend-producer`
- Local HEAD: `9166b77102610b4b2ec71c7fcb4e8a63642a9297`
- Pre-existing `apps/web/src-tauri/Cargo.toml` modification preserved.
- Context Sync: PASS (`node scripts/context-sync.mjs`).
- Project Manifest: current.
- `git diff --check`: PASS apart from the known Cargo line-ending warning.

## Effective evidence

Existing evidence demonstrates non-empty accounts and transactions for both InMemory and IndexedDB; categories remain partial. Transfers, splits, investments, budgets, loans and recurring rules lack dedicated non-empty producer assertions. R04 cases (commissioned/non-commissioned transfers, trash, split parity and historical/archive parity) are not demonstrated for either backend.

The required R03 matrix remains incomplete and the R04 matrix remains open. Global CI success cannot substitute for these specific tests.

## Decision

**R03/R04 PARTIAL — SPECIFIC RESERVATIONS**. No implementation files are staged or published because the required gates are not satisfied. No merge or progression to R05/R06/R07 was performed.
