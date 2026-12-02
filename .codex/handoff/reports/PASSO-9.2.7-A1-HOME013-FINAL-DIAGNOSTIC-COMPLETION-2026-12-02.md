# PASSO 9.2.7-A1 — Final Diagnostic Completion

## Esito

**VALIDATION PENDING — EVIDENCE INCOMPLETE**. The independent CI run `46925357630` verified frozen lockfile, recursive typecheck/build, contract gates, 818 tests with zero failures, and 3/3 LocalSyncHost tests. Global lint, global format, manifest and Playwright failed. This update corrects the Playwright diagnostic to build in the same job and makes the candidate checkout explicit; a new run is required.

## R01–R06

- R01: manifest stale in run `46925357630`; official generator/check remains required after final workflow/docs changes. Cargo must remain excluded from the published candidate.
- R02: Playwright job now runs `pnpm run build` before Chromium installation and tests; no timeout, test or config changes.
- R03: baseline/checkpoint comparison jobs collect independent ESLint/Prettier artifacts with immutable refs and `fail-fast: false`; run artifacts showed global failures, not package failures.
- R04: package TypeScript correction is unchanged; official package typecheck and negative cases pass. `BatchFor` outer non-distributive guard and fixed-tuple length guard remain present.
- R05: LocalSyncHost is PASS in CI (3/3); the previous local EACCES remains environmental debt, not a functional regression.
- R06: this report and LATEST are published only on the validation branch.

## Baseline and publication

- `main` remains `5cf7c6e0452d40dd571150578dc748cff65a6e16`.
- Validation branch candidate is the current branch head after this update.
- No contract production source, `ci.yml`, Cargo, or main branch was modified.
- CI run ID for the corrected workflow: **PENDING**.

## Gate reconciliation

| Gate | Current evidence |
|---|---|
| Frozen lockfile | PASS in run 46925357630 |
| Contract typecheck/tests/build | PASS |
| Recursive typecheck/build | PASS |
| General suite | PASS: 818, 0 failed, 4 skipped |
| LocalSyncHost | PASS: 3/3 in CI |
| Global lint/format | FAIL; comparison artifacts available, remediation not authorized |
| Manifest | FAIL: stale; regeneration required on final content |
| Playwright | FAIL in prior run due missing same-job build; corrected, rerun pending |

Original LC01–LC30, CH01–CH20, CH-S01–CH-S08, C01–C06, G01–G04 and EX-A1-01–03 retain the meanings recorded in the prior immutable reports. No criterion is redefined. A1 is not accepted on main; Passo 9.2.7-B remains unauthorized.
