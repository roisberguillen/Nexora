# PASSO-9.2.6 — HOME-013 Additive TypeScript Contract

## Baseline and ownership

Initial baseline: `main` at `1b58fc57eba279313ff76cddea11d711502ee18e`; pre-existing Cargo modification preserved and unstaged. The new contract is owned by `@nexora/application` because that package owns `readLedgerSnapshot` and cross-platform application read contracts, while `@nexora/database` supplies concrete repository implementations. No dependency cycle, package.json, lockfile, repository or consumer change was introduced.

Files: `packages/application/src/HomeFinancialSnapshot.ts`, `packages/application/src/HomeFinancialSnapshot.test.ts`, additive exports in `packages/application/src/index.ts`.

## Contract

`HomeFinancialSnapshot` requires all nine readonly domain collections: accounts, transactions, transfers, transactionSplits, categories, investmentPositions, budgets, loans and recurringRules. `HomeFinancialSnapshotScope` uses a literal complete collection tuple plus current/previous periods, currency, financial month start and `historicalDataRequired: true`; it cannot represent an incomplete coherent scope.

`HomeFinancialSnapshotCapability.readHomeFinancialSnapshot(request)` is optional and does not alter `LedgerRepository`. `HomeFinancialSnapshotResult` has four discriminated branches: `coherent` (complete snapshot + backend provenance + `backend-transaction-complete` evidence), `unsupported` (capability/scope), `invalidated` (write, ledger, connection or obsolete request), and `failed` (transaction/read). Non-coherent branches expose no snapshot.

Provenance separates backend, ledger identity produced by the backend, per-read identity, exact scope and optional application revision. The application revision is a publication guard, not transaction proof. No producer or backend implementation was added.

## Compatibility matrix C01–C18

| ID | Verification | Type/command | Result |
|---|---|---|---|
| C01 | coherent requires nine collections | application test + tsc | PASS |
| C02 | budgets missing impossible in snapshot type | compile contract | PASS |
| C03 | loans missing impossible | compile contract | PASS |
| C04 | recurringRules missing impossible | compile contract | PASS |
| C05 | any required collection missing rejected | structural type | PASS |
| C06 | incomplete scope cannot be coherent | literal scope tuple | PASS |
| C07 | coherent requires provenance | discriminated union/tsc | PASS |
| C08 | unsupported has no snapshot | runtime test | PASS |
| C09 | invalidated has no snapshot | runtime test | PASS |
| C10 | failed has no snapshot | runtime test | PASS |
| C11 | four branches discriminate | runtime test | PASS |
| C12 | legacy LedgerRepository unchanged | application/domain tsc | PASS |
| C13 | legacy test double unchanged | LedgerSnapshot tests | PASS |
| C14 | readonly collections | declarations/tsc | PASS |
| C15 | existing domain imports | source inspection + tsc | PASS |
| C16 | application revision separate from evidence | runtime assertion | PASS |
| C17 | public additive export | index export + tsc | PASS |
| C18 | no circular dependency | package graph/source inspection | PASS |

These are compile-time/static and focused runtime contract checks; they do not certify backend transaction behavior.

## Verification commands

- `vitest run packages/application/src/HomeFinancialSnapshot.test.ts packages/application/src/LedgerSnapshot.test.ts`: **11 passed / 0 failed**, exit 0, 5.20 s.
- `tsc -p packages/application/tsconfig.json`: PASS.
- `tsc -p packages/domain/tsconfig.json`: PASS.
- Web `tsc` projects: PASS.
- Vite/PWA build: PASS; existing chunk-size warning only.
- `git diff --check`: PASS.
- pnpm/Corepack remains registry-blocked; no browser test was required for this typed contract.

## Boundaries and future 9.2.7

No backend, `readHomeFinancialSnapshot` producer, adapter integration, Dashboard, OfflineBanner, formula or storage was modified. Unsupported remains conservative: no certification, empty arrays, false zero or stale substitution. Future 9.2.7 should define one backend producer at a time, beginning with the existing transaction capability and parity/rollback tests, subject to CP1 approval.

## Reservations

CP1 is progressively authorized only for this typed contract, not approved globally. CP4, T033, backend coherence, adapter integration, offline indicator and HOME-007 runtime reservation remain open.

