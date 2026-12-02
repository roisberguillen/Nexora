# PASSO 9.2.7-A1 — Validation Branch & CI Diagnostics

## Esito

**CHECKPOINT PUBLISHED — VALIDATION PENDING**

Branch `codex/home013-a1-contract-hardening` contains the validated contract checkpoint and the new diagnostic workflow. `main` remains unchanged at `5cf7c6e0452d40dd571150578dc748cff65a6e16`. Cargo remains preserved and unstaged.

## Publication

- Workflow: `.github/workflows/home013-a1-diagnostics.yml`
- Branch head after this documentation commit: recorded by the push result.
- Workflow purpose: frozen pnpm install, package typecheck/test/build, recursive typecheck, Codex and context validation.
- Existing `ci.yml` was not modified.
- No merge or auto-merge was performed.

## Evidence

Local checkpoint evidence remains: package typecheck/lint/format/build PASS; 22 contract/Home/Ledger tests PASS; recursive typecheck/build equivalents PASS; Codex validator and context-sync PASS. The local frozen install remains unavailable because Corepack cannot resolve `registry.npmjs.org`; the diagnostic workflow is intended to provide the authoritative runner evidence. CI run ID and result are **PENDING** until GitHub Actions starts and completes for the workflow commit.

The contract checkpoint is `90e7f9d83d5cba220adccf44bf61dd31a69b3e3d`; the current documentation/workflow commit must not be confused with that implementation SHA. Global lint/format and LocalSyncHost debt remain open and are not waived by this publication.

## Open decisions

Wait for the workflow run associated with this branch head. Only after frozen install and diagnostics succeed may a draft PR be reviewed. Passo 9.2.7-B remains unauthorized; HOME-013, CP1, CP4 and T033 remain open; Local Hub remains suspended.
