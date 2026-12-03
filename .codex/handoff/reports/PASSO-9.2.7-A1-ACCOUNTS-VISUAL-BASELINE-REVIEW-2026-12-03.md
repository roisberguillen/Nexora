# PASSO 9.2.7-A1 — Accounts Visual Baseline Review

## Scope

The diagnostic workflow now includes `accounts-visual`, a fail-fast-disabled matrix running `test/e2e/accounts.spec.ts --project=chromium-1440` on main and the triggering candidate SHA with identical Node, pnpm, Chromium, build and fixture conditions. Artifacts are uploaded with `if: always()` and include `test-results/` and `playwright-report/`.

## Baseline protection

`test/e2e/accounts.spec.ts-snapshots/accounts-1440-chromium-1440-linux.png` was not modified. No Accounts UI, Design System, Transactions, Home or other snapshot was changed.

## Required evidence

The next workflow run will publish separate artifact names `home013-accounts-visual-<sha>` for main and candidate. ChatGPT can then compare expected, actual and diff PNGs, traces, dimensions and SHA-256 values under the same environment. This report does not pre-classify the baseline or approve its replacement.

## Outcome

`VALIDATION PENDING`. The candidate is ready for independent Accounts artifact production; snapshot replacement remains subject to a separate user approval. Main, Cargo, HOME-013 and all previously green gates remain unchanged.
