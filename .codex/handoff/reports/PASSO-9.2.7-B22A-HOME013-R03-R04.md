# PASSO 9.2.7-B.2.2-A — R03/R04 Financial Correctness

## Result

**R03/R04 PARTIAL — SPECIFIC RESERVATIONS**.

The verified baseline CI `47173112532` is green, but its global success does not prove the required 18 combinations or the distinct R04 cases. Existing tests demonstrate non-empty accounts, transactions and categories for InMemory and IndexedDB, plus exact Money/minor-unit assertions.

## R03 matrix (current evidence)

| Backend | Collection | Evidence | Status |
|---|---|---|---|
| InMemory | accounts | `createInMemoryTransactionalReadPort.test.ts` seeded read | VERIFIED |
| InMemory | transactions | same seeded read, transfer legs included | VERIFIED |
| InMemory | categories | seeded repository read | PARTIAL |
| InMemory | transfers | no dedicated non-empty producer assertion | OPEN |
| InMemory | transactionSplits | no dedicated fixture | OPEN |
| InMemory | investmentPositions | no dedicated fixture | OPEN |
| InMemory | budgets | no dedicated fixture | OPEN |
| InMemory | loans | no dedicated fixture | OPEN |
| InMemory | recurringRules | no dedicated fixture | OPEN |
| IndexedDB | accounts | `IndexedDbTransactionalRead.test.ts` seeded read | VERIFIED |
| IndexedDB | transactions | same seeded read, exact bigint/currency checks | VERIFIED |
| IndexedDB | categories | seeded store read | PARTIAL |
| IndexedDB | transfers / splits / investments / budgets / loans / recurring | no complete dedicated fixture matrix | OPEN |

## R04 matrix

Transfer without fee, transfer with fee, trash semantics, split parity and historical/archive parity remain **OPEN** for both backends. No adapter correction is justified without those specific fixtures and legacy comparisons.

No code, domain, schema, dependency, lockfile, UI, snapshot or Cargo changes were made. R05–R07 remain outside this mandate.
