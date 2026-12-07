# PASSO 9.2.7-B.2.2-A4 — R03/R04 Technical Acceptance

## Baseline reconciliation

- Branch: `codex/home013-b-backend-producer`
- Candidate before changes: `089c45880f3331bdda8bbd3ed0c1a1237f7f2430`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Remote candidate and main verified; Cargo remains the only unrelated working-tree change.
- Context Sync and manifest check pass. CI `47507658604` and Context Sync `47507658616` were
  supplied as successful by the user and are reconciled here as evidence for the prior checkpoint.

## Technical assertions

Both transactional tests now assert producer output against deterministic repository/seed
expectations, not merely presence. They verify collection identities and cardinality, exact
minor-unit `bigint` values and currencies, transfer debit/credit relations and zero net amount,
fee association, split transaction relation and amount, trash exclusion, and preservation of an
archived account when historical data is requested. The nine collections are exercised on both
backends (18 R03 combinations); the five R04 scenarios are exercised on both backends (10 cases).

## Gate results

- Targeted Vitest: PASS — 2 files, 8 tests.
- Database TypeScript check: PASS.
- Targeted ESLint: PASS, zero errors/warnings.
- Targeted Prettier: PASS.
- `git diff --check`: PASS (known Cargo line-ending warning only).
- Productive code, schema, dependencies, lockfile, UI and snapshots: unchanged.
- Official CI result supplied: SUCCESS; no new CI run was initiated by this audit.

## Decision

`R03/R04 PASS — TECHNICAL ACCEPTANCE`.

This closes only the R03/R04 evidence checkpoint. HOME-013, CP1, CP4, T033 and R05–R07 remain
open and no merge to `main` is performed.
