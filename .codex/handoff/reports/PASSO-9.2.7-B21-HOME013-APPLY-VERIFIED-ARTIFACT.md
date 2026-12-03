# PASSO 9.2.7-B.2.1 — Apply Verified Artifact and Implement

## Artifact verification

- Archive: `github-actions-artifact-15745633191.zip`
- Archive SHA-256: `3c70a10cef7eb3579936ea6ad4b404b468e7e90257c9d1890c77d62950a88525` — verified.
- `packages/database/package.json`: `084cf818a58d0a59541e89b48d5978c092ba423bab6b16dcfa2302104d993b5a` — verified.
- `pnpm-lock.yaml`: `a0220408c62cf004385cfe2e2438ca4572ae3d2df2171acb14256863ed65d496` — verified.
- Source baseline: `a1cae3ae995397912beee9f2597af6c07bc8a325`.

## Applied changes

Only the verified package manifest and lockfile were copied from the artifact. Cross-package imports were normalized to `@nexora/ledger-contracts`. Cargo and unrelated files were preserved.

## Validation status

**WORKSPACE APPLIED — FINANCIAL VALIDATION PENDING.** Local typecheck cannot resolve the new workspace package until dependencies are installed from the recovered lockfile. The IndexedDB producer still returns raw records and therefore must not be accepted as domain-correct until the official LedgerRecords mappers and trash/transfer semantics are applied and tested with non-empty financial fixtures. No false acceptance is claimed.
