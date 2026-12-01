# PASSO-4-FINANCIAL-2026-12-01

- Mandate: BILRIVA Home V2 — verifica finanziaria e contabile
- Operational step: Passo 4
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `b3d2e298a47af10f1883cdbcdbc926e59b349773`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Protection and sources

- Local and remote HEAD matched the expected baseline before testing.
- `apps/web/src-tauri/Cargo.toml` remained untouched and unstaged.
- No code, tests, formulas, fixtures, database, schema, backup or sync configuration changed.
- Only synthetic fixtures and isolated browser storage were used.
- Sources: ledger reports, Home view model/chart, Money/LocalDate, financial period, Budget tests,
  Home V2 specification/plan/tasks, Q02 and Home/Design Token registers, prior handoffs.

## Test results

| Group | Result |
| --- | --- |
| `ledgerReports.test.ts`, `Money.test.ts`, `LocalDate.test.ts` | PASS — 3 files, 8 tests |
| `Budget.test.ts`, `financialPeriodPresentation.test.ts` | PASS — 2 files, 5 tests |
| `buildDashboardViewModel.test.ts`, `ExpenseChart.test.tsx` | PASS — 2 files, 19 tests |
| C4 income/expense E2E, Chromium 320 | PASS — 1 test |
| C4 transfer E2E, Chromium 320 | PASS — 1 test |

Financial groups executed: **32 unit/component tests passed; 0 failed**. E2E financial regressions:
**2 passed; 0 failed**. No application correction was made.

## Q02 / FR-004 evidence

| State | Static/runtime evidence | Result |
| --- | --- | --- |
| expected | view model and existing Q02 tests include pertinent expected values | PASS in available evidence |
| booked | domain/view-model tests and C4 flow | PASS |
| reconciled | domain/view-model tests and C4 flow | PASS |
| cancelled | excluded by existing model rules and regression coverage | PASS |
| expected-only period | contract is represented in model tests; no new mutation observed | PASS with runtime coverage reservation |
| unavailable/unknown data | `financialLedgerStatus` distinguishes unknown from empty | PARTIAL; HOME-013 remains pending |

Budget remains on its distinct booked/reconciled filter; no Home formula was changed.

## Accounting integrity

- Income, expense and savings derive from the existing domain reports/view model chain.
- Transfers are handled by the existing transfer contract and are not classified as income/expense;
  the C4 transfer regression passed.
- Split and cancellation behavior is covered by existing domain/view-model tests; no double-counting
  defect was reproduced.
- Home reads did not produce persistent mutations in the executed synthetic scenarios.
- Period boundaries and LocalDate/financial-period tests passed for the available cases.

## Precision and HOME-007 dossier

- Monetary values remain `Money`, BigInt minor units and existing formatters.
- No floating-point value is used as the accounting source.
- The chart dataset is built from complete aggregation before Top 3 slicing, with deterministic
  ordering, exact `Altre` residual and shared data for Bars, Pie, legend and accessible table.
- Currency filtering is applied by the existing view-model contract; no implicit conversion was found.
- Empty denominator is guarded; no division-by-zero failure was reproduced.

The current percentage expression is integer-based and truncates to two decimals:

```text
(amountMinor * 10_000n) / totalMinor / 100
```

This preserves accounting precision but can make displayed percentages sum below 100.00. The
approved sources do not prescribe truncation versus rounding. Alternatives (rounding, or last-row
reconciliation) remain proposals only; no formula was changed.

## Missing coverage and reservations

- exhaustive multi-currency and extreme BigInt cases;
- all February/leap-year and extreme domain dates;
- complete expected-only runtime scenario;
- full six-viewport financial E2E matrix;
- formal percentage presentation decision;
- HOME-007/CP3 approval and HOME-013/CP4 approval.

No financial anomaly was reproduced. No correction proposal is implemented.

## Outcome

`PASS WITH RESERVATIONS`: financial tests and primary C4 accounting regressions passed, while
remaining precision-policy, edge-case and formal mapping reservations stay open. Passo 5 is not
started.
