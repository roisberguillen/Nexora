# Roadmap R08 — HOME-013 Evidence Reconciliation

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Candidate: `f60d233` (roadmap publication); implementation evidence remains on validated SHAs.
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo modification: pre-existing, preserved and excluded.

## Reconciled evidence

| Area | Evidence | Status | Reservation |
|---|---|---|---|
| R03 collections | A4 producer/repository equivalence assertions; 18/18 matrix | VERIFIED | Runtime breadth bounded by backend fixtures |
| R04 accounting | A3/A4 transfer, fee, split, trash and archive assertions; 10/10 | VERIFIED | No new accounting semantics |
| R05 lifecycle | B2 lifecycle guards and deterministic concurrent-write tests | PARTIAL | Abort/close unsupported by public contract; ledger replacement partial |
| R06 isolation | InMemory and IndexedDB returned-batch container isolation | VERIFIED | No production UI impact |
| R07 browser flow | CI `47905249087`, verify `146928221741`, Playwright PASS | VERIFIED | Harness is test-only and uses `?e2e=1` |
| Financial invariants | Money minor units, BigInt, currency and transfer neutrality assertions | VERIFIED | Native/OPFS evidence outside this phase |
| UI Home | Existing Home evidence and approved visual baseline | VERIFIED WITH RESERVATIONS | CPs remain governed by their own gates |

## Decision

R08 is complete as an evidence-reconciliation phase. It does not close HOME-013, CP1, CP4, T033,
CP8 or the remaining R05 reservations. R09 is next and must be routed before implementation.

## Checks

- `node scripts/context-sync.mjs`: PASS.
- `node scripts/project-manifest.mjs --check`: PASS.
- `git diff --check`: PASS.
- No application code, financial formulas, persistence contracts or snapshots changed.
