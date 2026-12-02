# PASSO 9.2.7-A1 — HOME-013 Final Acceptance & Controlled Exception

## Esito

**BLOCKED — lockfile coherence is mandatory and could not be verified.** The local contract correction is present and package/workspace checks are green, but Corepack cannot obtain pnpm 11.9.0 (`ENOTFOUND registry.npmjs.org`). The mandate explicitly excludes a waiver for lockfile coherence. Therefore no code is published in this step.

## Baseline and correction identity

- Local and remote baseline: `main` at `5a6a051dea26158794aa57c9522a587127b67b5b`.
- Cargo change preserved and unstaged.
- Corrected files remain local and unstaged.
- `TransactionalReadPort.ts` SHA-256: `786346DAEA176D8A54151EBBBF1DDA380F944FC97A2F3EA1320186BD98DDAFBA`.
- `TransactionalReadPort.test.ts` SHA-256: `FAFDA9AB246FD8AA0E0BAB46A48B2A112AAE740B6C8AFCC00A537E29EE62DAC2`.
- Router: `localized_bug`, `STANDARD`, low data risk.

## Current evidence

The package correction includes fixed-tuple length rejection, non-distributive batch mapping, union/rest rejection and coherent request/provenance/result constraints. Current evidence from the same working-tree content: recursive typecheck of 10 workspace packages PASS; recursive TypeScript builds PASS; package lint/format/build PASS; 22 targeted contract/Home/Ledger tests PASS; Codex validator, context-sync and diff check PASS.

Global lint and format remain red (272 ESLint diagnostics and 388 Prettier files). Full suite remains 816 passed, 2 LocalSyncHost failures (`EACCES 127.0.0.1`), 4 skipped. These are recorded separately in `docs/context/TECHNICAL_DEBT_HOME013_A1.md`; exact historical attribution remains not determined. No new contract, financial or dependency-boundary regression was observed.

## Mandatory blocker

The official `corepack pnpm install --frozen-lockfile --offline --ignore-scripts` could not start because Corepack attempted to download pnpm 11.9.0 and DNS returned `ENOTFOUND registry.npmjs.org`. Static inspection confirms the importer `packages/ledger-contracts` has `@nexora/domain: workspace:*` resolving to `link:../domain`, with no new dependency, but static inspection is not accepted as the frozen lockfile gate. Code publication must wait for an operational pnpm/cache or an equivalent verifiable frozen check.

## Acceptance reconciliation

LC01–LC30, CH01–CH20, CH-S01–CH-S08 and C01–C06 retain the original meanings from the corrective handoff. Current package typecheck/test evidence verifies the contract rows; backend lifecycle evidence remains runtime pending. G01–G03 are current/verified; G04 remains NOT DETERMINED for exact historical lint/format attribution. C06 and lockfile coherence are BLOCKED.

## Publication

Published only this handoff, `LATEST.md`, the technical-debt register and the required UI/UX review. The corrected contract and tests were intentionally not staged. Passo 9.2.7-B, HOME-013, CP1, CP4 and T033 remain open; Local Hub remains suspended.
