# PASSO 9.2.7-A1 — HOME-013 Final CI Reconciliation

## Esito

**PASS WITH RESERVATIONS** for the diagnostic reconciliation; this is not approval for merge into `main`.

## Baseline and integrity

- Main required baseline: `5cf7c6e0452d40dd571150578dc748cff65a6e16`.
- Operational branch expected: `codex/home013-a1-contract-hardening`.
- Local branch HEAD: `af46e654aa438a3cdedfa3b68c0af134031c8606`.
- Remote lookup was unavailable in this runtime (`Could not resolve host: github.com`); prior published SHA is retained as the branch reference.
- Cargo remains modified and unstaged.
- Contract hashes remain exactly the recorded values: source `786346DAEA176D8A54151EBBBF1DDA380F944FC97A2F3EA1320186BD98DDAFBA`, tests `FAFDA9AB246FD8AA0E0BAB46A48B2A112AAE740B6C8AFCC00A537E29EE62DAC2`.
- Lockfile local SHA: `419AB10BD85396AB2A96C581E4EF4C52A5BEF8E7300F2D2B5418694EE535D16B`.

## D01–D06 matrix

| ID | Evidence and verified SHA | Result | Reservation |
|---|---|---|---|
| D01 Manifest | CI run `46930048056`, manifest job failed stale; official generator and clean-worktree procedure recorded | FAIL/PENDING | final candidate manifest needs a new CI check |
| D02 Dashboard visual | CI run `46930048056`, dashboard visual failed at `dashboard.spec.ts:395`; 1440×2055 expected vs 1440×3353 actual, 468970 pixels | NOT DETERMINED | no baseline/candidate artifact diff available in this runtime; no snapshot update |
| D03 TypeScript | candidate package tsconfig compilation; union/open-rest/broad scopes proven `never`, assignment rejected TS2322, no TS2578 | PASS | backend runtime remains separate |
| D04 ESLint/Prettier | CI comparison jobs/artifacts report global lint/format failures; exact normalized artifact sets not locally retrievable | NOT DETERMINED | no global fixes or waivers applied |
| D05 Frozen lockfile | CI `46930048056`: frozen install PASS; local offline Corepack remains blocked by `ENOTFOUND registry.npmjs.org` | PASS WITH RESERVATION | CI proves online frozen install, not local offline equivalence |
| D06 LocalSyncHost | CI `46930048056`: 3/3 PASS and suite 818 PASS/0 FAIL/4 skipped | PASS WITH RESERVATION | prior local EACCES remains environmental history |

## CI reconciliation

The referenced run contains 7 successful and 4 failed jobs: contract, recursive typecheck/build, tests and LocalSyncHost passed; global lint, global format, manifest and Playwright failed. Context-sync run `46930048019` passed. Official CI run `46930048030` failed. These results are kept as CI evidence and are not replaced by local claims.

Original LC01–LC30, CH01–CH20, CH-S01–CH-S08, C01–C06, G01–G04 and EX-A1-01–03 retain their prior meanings. HOME-013, CP1, CP4 and T033 remain open. No code, workflow, manifest, lockfile, snapshot, Cargo, merge or main push was performed by this reconciliation.

## Remaining decisions

1. Re-run D01/D02/D04 on an authenticated environment that can retrieve the GitHub artifacts and final candidate run.
2. Decide separately whether the visual mismatch is pre-existing, candidate regression, snapshot alignment or environmental.
3. Keep A1 off `main` until manifest and Playwright are resolved or explicitly accepted by a future mandate.
