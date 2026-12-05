# PASSO 9.2.7-B.2.2-A3 — R04 Final Closure and CI Validation

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Starting HEAD: `fed4d74685a2dd6f965d3e6e0ee14e88d227fcc7`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo modification preserved and excluded.

## Changes and evidence

The two transactional backend tests now include executable historical/archive evidence: archived
accounts are written through the repository API and returned by reads with
`historicalDataRequired: true` for InMemory and IndexedDB. Existing R03 and transfer/split/trash
assertions remain intact. No production, schema, dependency, lockfile or UI file changed.

- Targeted Vitest: PASS — 2 files, 8 tests.
- Database TypeScript check: PASS.
- Targeted ESLint: PASS, zero errors/warnings.
- Targeted Prettier: PASS.
- `git diff --check`: PASS (known Cargo line-ending warning only).
- R03: 18/18 collection/backend combinations verified.
- R04: 10/10 scenarios represented across both backends (no-fee transfer, fee transfer, trash,
  split and historical/archive).

Full CI must run on the new candidate SHA. Local Corepack previously failed with
`ENOTFOUND registry.npmjs.org`; this report does not claim CI success. Context Sync and manifest
are regenerated after documentation changes.

## Outcome

`R03/R04 LOCAL VALIDATION PASS — CI VALIDATION PENDING`.
