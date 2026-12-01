# PASSO-3.2.1-FUNCTIONAL-2026-12-01

- Mandate: BILRIVA Home V2 — completamento verifiche funzionali residue
- Operational step: Passo 3.2.1
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `30e05a1dd91e17c7eec9ed93157964b57c2ea7de`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Baseline and protection

- Local and remote HEAD matched the expected baseline before testing.
- The pre-existing `apps/web/src-tauri/Cargo.toml` modification was preserved and unstaged.
- No code, tests, fixtures, configuration, lockfile, decisions or checkpoints changed.
- Browser tests used synthetic/demo fixtures and isolated storage only.

## Residual E2E groups

| Group | Command scope | Result |
| --- | --- | --- |
| Dashboard residual | `dashboard.spec.ts`, Chromium 320, five tests excluding prior chart smoke | 3 passed, 2 skipped |
| App Shell residual | `app-shell.spec.ts`, Chromium 320, search/offline tests | 0 passed, 2 skipped |
| Transactions navigation | `transactions.spec.ts`, Chromium 320, list and new movement tests | 2 passed |

Skipped tests are existing conditional scenarios, not modified: cross-tab IndexedDB, desktop sidebar
on the mobile viewport, dark-theme search and offline build path. They remain coverage gaps for the
appropriate later gate.

## Cumulative evidence without duplication

- Unit/component evidence from Passo 3.2: 45 passed.
- Prior isolated E2E evidence: 2 passed (shell smoke and chart smoke).
- New Passo 3.2.1 E2E evidence: 5 passed, 4 skipped.
- Cumulative recorded evidence: **52 passed**, with the four new skips explicitly retained.
- No E2E failure was observed in the executed groups.

## Functional matrix

| Area | Requirement/tasks | Result | Residual |
| --- | --- | --- | --- |
| KPI and empty Home | FR-001–004, FR-017; T011–T017 | PASS in unit/component and empty Home E2E | full viewport matrix pending |
| Period selector | FR-006; T018–T030/T034 | PASS for existing model/component evidence; dashboard period flow previously passed | full keyboard/popover E2E pending |
| Barre/Torta | FR-005/007; T019/T023/T031/T032/T035 | PASS in component and prior chart E2E | HOME-007 remains pending approval; deep finance is Passo 4 |
| Navigation/shell | FR-008/016; T038–T043 | PASS for shell, list navigation and new movement tests | full Menu/back matrix pending |
| Quick action `+` | FR-009; T041–T043 | PASS for mobile new movement form | five-function Menu matrix pending |
| Operational states | FR-013; T020/T024/T033/T036 | PARTIAL; empty Home evidence present | loading/error/partial and HOME-013 mapping pending |

## Anomalies

No reproducible application defect was established in the definitive groups. Skips are coverage
conditions already encoded by the existing tests, not corrected or reinterpreted here.

## Pending coverage and decisions

- Complete six-viewport functional matrix and desktop-only cases.
- Execute or review the skipped cross-tab, offline and theme scenarios in their intended projects.
- Complete period keyboard/popover behavior and Menu/back coverage.
- Keep HOME-007 and HOME-013 `TECHNICAL MAPPING — PENDING VERIFICATION`.
- Keep CP1–CP8, R1–R6 and checklist reservations open.
- Passo 4 may be proposed only after independent review; it is not started or approved by this report.

## Outcome

`PASS WITH RESERVATIONS`: the residual executable groups passed, but skipped scenarios and formal
mapping approvals prevent closure of the complete Home V2 acceptance matrix.
