# PASSO 9.2.7-A1 — Final Differential Diagnosis

## Esito

**DIAGNOSIS PENDING — EVIDENCE INCOMPLETE**

The verified CI run `46930048056` (SHA `ef5945bc821d8e7d6b104576080aa40b041aeb4c`) provides positive contract, lockfile, recursive build/typecheck and LocalSyncHost evidence, but D01 manifest, D02 visual, and D04 differential artifact conclusions are not yet complete. This update adds artifact preservation and a same-job build before Dashboard Playwright. No application source or snapshot was changed.

## Differential table

| Diagnosi | Evidenza | Origine | Esito | Decisione necessaria |
|---|---|---|---|---|
| D01 Manifest | Run 46930048056 manifest job failed stale; new workflow records checkout SHA and manifest output | NOT DETERMINED | PENDING | inspect new artifact and clean candidate manifest |
| D02 Dashboard visual | Run 46930048056 failed at `dashboard.spec.ts:395`; expected 1440×2055 vs actual 1440×3353, 468970 pixels; new visual job preserves results after build | NOT DETERMINED | PENDING | compare main/candidate artifacts; no snapshot update |
| D03 TypeScript | package and recursive typecheck PASS; existing tests cover rests/unions; independent fixture artifact still required | — | PENDING | inspect explicit `IsNever<BatchFor<AlternativeScopes>>` compilation |
| D04 Lint/Format | comparison jobs and prior artifacts show global failures; exact diagnostic sets not yet extracted here | NOT DETERMINED | PENDING | compare normalized path/rule/file sets |

## Existing verified evidence

- Frozen lockfile: PASS in run `46930048056`.
- Contract typecheck/tests/build and package lint/format: PASS.
- Recursive typecheck/build: PASS.
- General suite: 818 PASS, 0 FAIL, 4 skipped.
- LocalSyncHost: 3/3 PASS in CI; prior local EACCES remains environmental history.
- Context sync run `46930048019`: SUCCESS.
- Official CI run `46930048030`: FAILURE.
- Main remains `5cf7c6e0452d40dd571150578dc748cff65a6e16`; no merge is authorized.

## Scope and next evidence

The workflow now preserves manifest diagnostics, checkout SHAs, Playwright output and traces where produced, and runs a candidate build in the same visual job. The original LC/CH/CH-S/C/G/EX criteria remain unchanged. The branch remains a validation checkpoint; A1 is not accepted on main and Passo 9.2.7-B remains unauthorized.
