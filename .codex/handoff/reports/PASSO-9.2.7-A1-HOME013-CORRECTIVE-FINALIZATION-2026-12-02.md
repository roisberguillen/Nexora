# PASSO 9.2.7-A1 — HOME V2 Corrective Finalization

## Esito

**A1 PASS WITH RESERVATIONS** — the candidate is ready for an explicit final-acceptance/merge decision, not for automatic merge.

## Verified state

- Branch: `codex/home013-a1-contract-hardening`
- Candidate before this report: `5f643e470ca9ca2429f147a0113de174150117e0`
- Main remains: `5cf7c6e0452d40dd571150578dc748cff65a6e16`
- Cargo remains local and excluded.
- Official context-sync and Codex validator: PASS.
- Manifest was regenerated with the official generator in a clean worktree excluding Cargo; clean-worktree manifest check: PASS.
- HOME-013 contract hashes and TypeScript evidence remain unchanged and verified.

## CI evidence reconciliation

Runs `46973239359`, `46973240200` and `46973239703` were the referenced final diagnostics. Prior verified CI evidence includes frozen install PASS, recursive typecheck/build PASS, contract gates PASS, 818 tests with 0 failures and 4 skips, and LocalSyncHost 3/3 PASS. Global lint/format remain historical debt. The Dashboard visual mismatch remains unresolved as a classification question; no snapshot or UI correction was applied without a demonstrated approved regression.

## Residual task matrix

| Area | State | Next dependency |
|---|---|---|
| T001–T026 | Demonstrated by prior Home implementation evidence | final independent review |
| T027–T039 | Implemented with targeted evidence; visual/runtime reservations remain | CI/artifact review |
| T040–T055 | Implemented or documented; native/runtime residues remain | acceptance decision |
| T056 | Not complete | explicit user CP8 decision |
| HOME-007 | PASS WITH RESERVATIONS | visual baseline decision |
| HOME-013 | Contract verified; backend lifecycle pending | Passo 9.2.7-B authorization |
| CP1/CP4/T033 | OPEN | explicit checkpoint review |
| R1–R6 | OPEN where runtime/native evidence is absent | native/runtime verification |

No new requirements were introduced. The shortest safe next step is an explicit user decision on the remaining visual/manifest/global-gate reservations, followed by a separately authorized merge decision. Passo 9.2.7-B and all backend work remain unauthorized.
