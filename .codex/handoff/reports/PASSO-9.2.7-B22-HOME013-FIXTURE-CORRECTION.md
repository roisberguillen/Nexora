# PASSO 9.2.7-B.2.2 — Financial Fixture Expectation Correction

## Correction

Both non-empty financial tests now build `expectedTransactions` from seed transactions plus every transfer debit leg, credit leg and optional fee. Assertions compare ID sets, uniqueness, exact `Money.amountMinor` bigint values, currency, kind and account relationships. The in-memory test locates the updated account by ID rather than array position.

## Verification

Prettier, manifest check and `git diff --check` pass locally. Official CI result for the new candidate remains pending. No producer, domain, dependency, lockfile, schema, UI, snapshot or Cargo changes were made.

R03–R07 remain open as previously documented.
