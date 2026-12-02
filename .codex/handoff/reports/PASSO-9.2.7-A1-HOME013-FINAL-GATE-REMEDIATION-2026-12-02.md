# PASSO 9.2.7-A1 — Final Quality Gate Remediation

## Esito

**A1 FAIL** — mandatory global quality gates remain red and require a separate scoped remediation decision. No unsafe global autofix or configuration workaround was applied.

## Baseline and evidence

- Branch: `codex/home013-a1-contract-hardening`
- Candidate baseline: `51f78e67e91fae755334a29f857b6a6c8c2070aa`
- Main: `5cf7c6e0452d40dd571150578dc748cff65a6e16` (unchanged)
- Cargo: preserved and unstaged.
- CI reference `46974152404`: typecheck/build/contract/context gates pass; global ESLint 272 errors, Prettier 165 files, manifest stale.

## Gate matrix

| Gate | Result | Evidence |
|---|---|---|
| Contract typecheck/tests/build | PASS | prior verified candidate evidence |
| Recursive typecheck/build | PASS | CI reference |
| Frozen lockfile CI | PASS | CI reference; local offline remains environment-blocked |
| Global ESLint | FAIL | 272 errors, predominantly `.agents` scripts/assets (`no-undef`, `no-empty`, `no-unused-vars`) |
| Global Prettier | FAIL | 165 files in referenced run; current full remediation not safely applied |
| Manifest | FAIL in referenced run | clean-worktree generation was previously verified; final candidate requires another CI confirmation |
| Dashboard Playwright | FAIL/reserved | visual mismatch remains unresolved; no snapshot or UI change authorized |
| Context sync/Codex validator | PASS | current repository checks |
| Git diff check | PASS | no whitespace errors |

## Remediation decision

The ESLint errors are not confined to the Home or contract scope. They include browser-global assumptions in `.agents/skills/design-taste-frontend` assets and unused/empty constructs across agent tooling. Correcting them safely would require a separately reviewed agent-skill/tooling remediation, not an A1 Home change. No global config, ignore list, autofix, snapshot, dependency or application edit was made.

The Prettier and manifest gates require a clean candidate regeneration and CI confirmation after all final documents are fixed; the prior run is not reused as a current PASS. Dashboard visual divergence remains a decision point, not an automatically correctable regression.

## Residual work

1. Authorize a separate `.agents` lint/tooling remediation or narrow governance scope.
2. Regenerate and verify the manifest on the final candidate in CI.
3. Perform the approved baseline/candidate Dashboard visual comparison and obtain a separate snapshot decision if needed.
4. Keep HOME-013, CP1, CP4, T033 and Passo 9.2.7-B open.
