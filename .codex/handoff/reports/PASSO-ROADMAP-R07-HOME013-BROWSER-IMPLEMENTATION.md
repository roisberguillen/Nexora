# Roadmap R07 — HOME-013 browser-effective producer implementation

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Starting HEAD: `df0d83e6aaf11a21d31145ec14caba676dee02f8`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo preserved and excluded.

## Implementation

Added a test-only browser boundary activated only by `?e2e=1`. It waits for the real startup ledger,
selects the existing IndexedDB backend, invokes its transactional read port and returns only
status/provenance/collection counts to the Playwright harness. Normal production navigation is
unchanged and no public financial API was altered.

Files:

- `apps/web/src/main.tsx`
- `test/e2e/home013-producer.spec.ts`

## Validation

- Web TypeScript check: PASS.
- Targeted ESLint/Prettier: PASS.
- Web production build: PASS.
- Producer/database tests: PASS — 3 files, 27 tests.
- Playwright execution: BLOCKED locally because the configured webServer invokes Corepack pnpm and
  registry DNS fails with `ENOTFOUND registry.npmjs.org`. CI validation is required.

## Outcome

`R07 IMPLEMENTED — PLAYWRIGHT VALIDATION PENDING`.

No merge or progression beyond R07 is performed until the browser test runs successfully in CI.
