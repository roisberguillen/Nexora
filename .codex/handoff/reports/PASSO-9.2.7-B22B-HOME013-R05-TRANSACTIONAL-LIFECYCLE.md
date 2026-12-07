# PASSO 9.2.7-B.2.2-B — HOME-013 R05 Transactional Lifecycle

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Starting HEAD: `df5ed0be7f70e50d33e7f0b5662f055196314b76`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo preserved and excluded.

## R05 matrix

| Scenario | InMemory | IndexedDB | Evidence |
|---|---|---|---|
| A — abort before/during read | NOT APPLICABLE | NOT APPLICABLE | `TransactionalReadPort` has no abort signal or cancellation hook |
| B — close during read | BLOCKED | BLOCKED | no deterministic backend hook exposes an in-flight close boundary |
| C — ledger replacement | PARTIAL | PARTIAL | distinct read identities and post-replacement reads verified; no runtime ledger-swap API exists |
| D — concurrent writes | VERIFIED | VERIFIED | new controlled tests preserve the first snapshot and expose the updated value only to the second read |

The tests use synthetic data and repository APIs only. No timing-based waits, skips or production
changes were introduced. Existing R01–R04 tests remain green.

## Validation

- Targeted Vitest: PASS — 2 files, 10 tests.
- Database typecheck: PASS.
- Targeted ESLint: PASS, zero errors/warnings.
- Targeted Prettier: PASS.
- `git diff --check`: PASS (known Cargo line-ending warning only).
- Manifest was stale before this checkpoint and must be regenerated after documentation changes.
- A4 CI success was supplied for `df5ed0b`; no new CI run is claimed for this candidate.

## Outcome

`R05 PARTIAL — SPECIFIC RESERVATIONS`.

The supported concurrent-write invariant is verified on both backends. Abort and close-during-read
require an explicit contract/backend capability that is not currently present; ledger replacement
is only partially evidenced. Do not advance to R06/R07.
