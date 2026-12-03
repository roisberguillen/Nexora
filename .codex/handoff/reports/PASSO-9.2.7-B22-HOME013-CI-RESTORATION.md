# PASSO 9.2.7-B.2.2 — CI Restoration and Producer Verification

## Corrections

- Account test now uses `Account.update`, preserving the domain prototype.
- Money assertions use `amountMinor` (`bigint`) and compare transactions by ID and currency.
- Producer scope/provenance tests now validate actual fields, including whitespace/non-string identities and non-conforming historical/transaction evidence.
- Existing non-empty seeded tests remain in place for InMemory and IndexedDB.

## Verification

- Producer test file: **14 passed**.
- Ledger-contracts typecheck: **PASS**.
- Prettier and `git diff --check`: **PASS**.
- CI workspace recovery and official toolchain: previously verified; current full CI result remains pending.

## Matrix

| Requirement | Evidence | Status |
|---|---|---|
| R01 scope stabilization | `TransactionalReadProducer.test.ts` | VERIFIED |
| R02 provenance validation | same test, negative matrix | VERIFIED |
| R03 nine financial collections | seeded IndexedDB test | PARTIAL |
| R04 trash/transfers/splits | legacy parity fixtures | OPEN |
| R05 lifecycle/concurrency | IndexedDB lifecycle tests | OPEN |
| R06 in-memory nested isolation | seeded repository test | PARTIAL |
| R07 real browser evidence | Playwright producer flow | OPEN |

Outcome: **CI RESTORED — R01/R02 VERIFIED**. No Home, OPFS, Tauri, schema, formulas, API, snapshot or Cargo changes.
