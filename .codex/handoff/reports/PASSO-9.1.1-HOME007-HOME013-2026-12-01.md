# PASSO-9.1.1 — HOME-007 / HOME-013

## Baseline, routing, governance

Initial baseline: `main` at `9305618e8bb4205b7692d69ce589cf2c069d9682`, matching requested HEAD. `apps/web/src-tauri/Cargo.toml` remained pre-existing and unstaged. Router classification: `localized_bug`, `STANDARD`, low data risk, Node equivalent. Relevant skills: router, context-sync, UI, testing, quality gates, commit-and-push.

Approved scope: BigInt mathematical correction already present; two fixed decimals only for Home category presentation; ExpenseChart-only correction; Home-only HOME-013 contract; no T033.

## Activity A — HOME-007

Changed only `apps/web/src/dashboard/ExpenseChart.tsx` and its focused test. The call is now exactly `formatPercentage(entry.percentageOfExpenses, 2, 2)`. Shared formatter, view-model, chart geometry and financial amounts are unchanged. Rendered component evidence includes Italian fixed-decimal output (`1,00%`, `2,00%`, `96,00%`) and preserves accessible table values while switching Barre/Torta.

Commit: `afb44dfa08d9da4108c8baecbc04ef48b718681e` (`fix(home): display expense percentages with two decimals`), pushed to `origin/main`.

Tests: targeted Vitest (ExpenseChart, view-model, Dashboard, existing FinancialAmount): **4 files / 34 passed / 0 failed / exit 0**. TypeScript web and Vite production/PWA build: **PASS**. `git diff --check`: **PASS**. pnpm remains blocked by Corepack DNS (`registry.npmjs.org` ENOTFOUND); managed Playwright Chromium was not available, so no browser regression is claimed. No real data used.

Activity A: **PASS WITH RESERVATIONS**; formal HOME-007 and CP3 approval remain with the user.

## Activity B — HOME-013

The autonomous contract dossier is published at [`PASSO-9.1.1-HOME013-TECHNICAL-CONTRACT-2026-12-01.md`](PASSO-9.1.1-HOME013-TECHNICAL-CONTRACT-2026-12-01.md). Quality gate check: simultaneous contract 1; typed dimensions 5; owner matrix 5 rows; financial matrix 11 rows; transitions 14 rows; combinations 8 rows; implementation plan 7 rows; acceptance cases 18 rows; residual decisions separated. It explicitly preserves the five-dimension simultaneous state, individual verified/unavailable values, guards, invalidation and governance sequence. No source code or T033 implementation was added.

Activity B: **COMPLETE AS PROPOSAL / NOT APPROVED**. CP4 and T033 remain pending.

## Handoff and residuals

The UI/UX review was updated for the component correction. Remaining reservations: R1–R6, CP3/CP4/CP8, managed Chromium, screen-reader/native SQLite/PWA install-update evidence and final user decisions. Passo 9 remains open; Passo 9.2 was not started. Next proposed action is independent review and explicit decisions on T024, CP4, shared-banner scope and T033.

