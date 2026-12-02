# PASSO 9.2.7-A1 — Validation Branch & CI Verification

## Classification

**CHECKPOINT PUBLISHED — VALIDATION PENDING**

## Baseline and branch

- Main before and after: `5cf7c6e0452d40dd571150578dc748cff65a6e16` (unchanged).
- Validation branch: `codex/home013-a1-contract-hardening`.
- Implementative checkpoint: `90e7f9d83d5cba220adccf44bf61dd31a69b3e3d`.
- Remote verification via `git ls-remote`: branch and main match the stated SHAs.
- Cargo remains modified and unstaged; no main commit, merge or auto-merge.

## Correction and local gates

The checkpoint contains only `packages/ledger-contracts/src/TransactionalReadPort.ts`, its contract tests, and the required UI/UX review. The correction hash is `786346DAEA176D8A54151EBBBF1DDA380F944FC97A2F3EA1320186BD98DDAFBA`; test hash is `FAFDA9AB246FD8AA0E0BAB46A48B2A112AAE740B6C8AFCC00A537E29EE62DAC2`. Tuple length guards, union/rest rejection, non-distributive mapping and request/batch/provenance/result coherence are present.

Local package typecheck, 22 contract/Home/Ledger tests, package lint, package format, package build, recursive typecheck/build equivalents, Codex validator, context-sync and staged diff checks passed. No backend, Domain, Application, persistence or UI implementation was changed.

## CI and lockfile

The official workflow is `.github/workflows/ci.yml`, triggered by `push` to `codex/**`; this checkpoint push triggered the branch workflow. A completed run ID/job result was not available at handoff time, so CI status is **PENDING/NOT VERIFIED**. The frozen lockfile gate is therefore also pending remote verification; local Corepack remains blocked by `ENOTFOUND registry.npmjs.org`.

Global lint/format and LocalSyncHost failures remain open technical debt from the main reports. They are not reclassified by this checkpoint. EX-A1-01/02/03 remain conditional and not accepted automatically.

## Matrices and open items

LC01–LC30, CH01–CH20 and CH-S01–CH-S08 retain the original meanings from the immutable corrective handoff. Current package typecheck/test evidence covers the contract criteria; C04/C05 backend lifecycle evidence remains pending. G01–G03 are represented by the reports and repository map; G04 remains not determined for full historical diagnostics. HOME-013, CP1, CP4, T033 and Passo 9.2.7-B remain open. Local Hub remains suspended.

## Draft PR

The branch is ready for a draft PR with base `main`, head `codex/home013-a1-contract-hardening`, title `HOME-013 A1 — Contract hardening validation checkpoint`. Merge and auto-merge are not authorized. PR creation was not performed automatically because no authenticated GitHub PR CLI/API result was available in this runtime.

## Recommendation

Wait for the CI run associated with `90e7f9d83d5cba220adccf44bf61dd31a69b3e3d`. Only after frozen install and required CI gates are reported may the user decide whether to merge into main.
