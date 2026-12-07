# Roadmap R06 — HOME-013 read isolation

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Starting HEAD: `89a52d0123d81dbde8611e31aaa354f49bc7744e`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo preserved and excluded.

## Evidence

Added deterministic InMemory and IndexedDB tests proving that mutating the returned batch container
does not mutate repository state. Existing entity immutability and transactional lifecycle tests
remain intact. No production code or public API changed.

- Targeted Vitest: PASS — 2 files, 13 tests.
- Database typecheck: PASS.
- Targeted ESLint and Prettier: PASS.
- `git diff --check`: PASS (known Cargo line-ending warning only).

## Outcome

`R06 VERIFIED WITH RESERVATIONS` — container isolation is demonstrated for both adapters; future
mutable nested domain fields would require dedicated fixtures. R07 remains next and is not started.
