# PASSO-3.2-FUNCTIONAL-2026-12-01

- Mandate: BILRIVA Home V2 — verifica funzionale
- Operational step: Passo 3.2
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `198da0f60f89210084ed54f4f4bb3fdbfa0d31ce`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Baseline and protection

- Local and remote HEAD matched the expected baseline before testing.
- The pre-existing `apps/web/src-tauri/Cargo.toml` modification was preserved and unstaged.
- No code, tests, fixtures, configuration, lockfile, decisions or checkpoints were changed.
- Tests used only the repository’s synthetic/demo fixtures and isolated browser storage.

## Preflight

- Node.js `24.15.0`: PASS
- pnpm `11.9.0`: PASS
- Vitest `4.1.10`: PASS
- Playwright `1.62.0`: PASS
- Chromium: operational
- `pnpm codex:route`: PASS, `localized_bug` / `STANDARD`
- `node scripts/doctor.mjs`: PASS for Node/pnpm
- `node scripts/context-sync.mjs`: PASS
- No real financial data accessed.

## Tests executed

| Command/scope | Result |
| --- | --- |
| `vitest run buildDashboardViewModel.test.ts` | PASS — 1 file, 18 tests |
| `vitest run Dashboard.test.tsx ExpenseChart.test.tsx appModels.test.ts financialPeriodPresentation.test.ts` | PASS — 4 files, 27 tests |
| `pnpm --filter @nexora/web build` | PASS — typecheck and production Vite build |
| Playwright `app-shell.spec.ts`, Chromium 320, grep shell accessibility | PASS — 1 test |
| Playwright `dashboard.spec.ts`, Chromium 320, grep periodo e grafico | PASS — 1 test |
| Combined dashboard/app-shell E2E run | NOT CONSOLIDATED — runner output stopped before a final summary; no failure was accepted as a product defect |

## Functional evidence

- KPI/view-model and application-model tests passed.
- Dashboard component, chart component and period presentation tests passed.
- Build passed with only the existing large-chunk warning.
- The isolated dashboard E2E confirmed the synthetic Barre/Torta equivalence flow at Chromium 320.
- The isolated shell E2E confirmed no overflow/accessibility failure in that scenario.

## Matrix and reservations

| Area | Status | Reservation |
| --- | --- | --- |
| KPI and six modules | PASS in targeted unit/component evidence | full viewport/E2E matrix not consolidated |
| Period selector | PASS in existing component/model evidence | complete keyboard/popover E2E not consolidated |
| Barre/Torta | PASS for targeted component and one E2E scenario | HOME-007 remains pending formal approval; financial depth is Passo 4 |
| Navigation/Menu/+ | PARTIAL | only shell smoke executed; full app-shell/transactions suite not consolidated |
| Empty/loading/error | PARTIAL | model/component evidence exists; full runtime states remain pending |

HOME-007 and HOME-013 remain `TECHNICAL MAPPING — PENDING VERIFICATION`. CP1–CP8 and R1–R6
remain open as previously documented. Local Hub remains deferred.

## Anomalies and missing coverage

No reproducible application defect was established in the tests with final results. The combined
Playwright invocation did not provide a complete summary in the runner window; this is an evidence
collection limitation, not a pass claim. Remaining coverage includes all six viewports, complete
Menu/transactions navigation, full period keyboard/popover behavior, loading/error/partial states,
and the deeper financial cases reserved for Passo 4.

## Outcome

`PASS WITH RESERVATIONS`: targeted functional evidence passed, but the complete Home/navigation
acceptance matrix is not closed. Passo 4 and any formal HOME mapping approval remain unauthorized.
