# PASSO 9.2.7-B.2.2-A2 — R03/R04 Actual Test Implementation

## Baseline and scope

- Branch: `codex/home013-b-backend-producer`
- Local HEAD: `0efb63fbb5950017650b7076d4d9d05338d6d08b`
- Main reference: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Pre-existing `apps/web/src-tauri/Cargo.toml` modification preserved and not staged.
- Productive code, schema, dependencies, lockfile, UI, snapshots and Cargo were not changed.

## Implemented evidence

The two authorized test files now contain executable deterministic fixtures for all nine
transactional collections on both backends (18 collection/backend combinations): accounts,
transactions, categories, transfers, transactionSplits, investmentPositions, budgets, loans and
recurringRules. Assertions compare typed domain values, identifiers, cardinality, currencies,
minor-unit `bigint` values and transfer/split relationships. The fixtures cover a transfer without
a fee, a transfer with a fee, split persistence and trash exclusion.

Modified implementation files (not published by this handoff):

- `packages/database/src/in-memory/createInMemoryTransactionalReadPort.test.ts`
- `packages/database/src/indexeddb/IndexedDbTransactionalRead.test.ts`

## Verification

| Check | Result |
| --- | --- |
| Targeted Vitest | PASS — 2 files, 8 tests |
| Database TypeScript check | PASS |
| Targeted ESLint | PASS — 0 errors/warnings |
| Targeted Prettier | PASS |
| `git diff --check` | PASS (Cargo line-ending warning only) |
| Full workspace gates | BLOCKED — Corepack registry access failed with `ENOTFOUND registry.npmjs.org` |
| R04 historical/archive scenario | OPEN |

R03 is covered by executable tests. R04 is PARTIAL: transfer no-fee, transfer with-fee, split and
trash are exercised for both backends; historical/archive equivalence remains unverified. No new
skip was introduced and no productive defect was observed.

## Outcome

`R03 VERIFIED — R04 PARTIAL — SPECIFIC RESERVATIONS`.

Because the mandatory full gate is unavailable locally and the historical/archive R04 scenario is
still open, the two test-file changes are intentionally not staged or published. The next step is
to run the gates in the authorized CI environment, then add the remaining historical/archive
scenario before considering implementation publication.
