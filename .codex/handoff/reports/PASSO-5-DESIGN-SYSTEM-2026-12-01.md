# PASSO-5-DESIGN-SYSTEM-2026-12-01

- Mandate: BILRIVA Home V2 — verifica Design System
- Operational step: Passo 5
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `744f2c99a3aecfe196a2fc97ed57aa4a37fa9ca3`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: router, context-sync, testing, quality-gates, nexora-ui, design-system, ui-ux audit, commit-and-push

## Explicit decisions recorded

1. Passo 4 accepted with reservations.
2. Percentages are approved for presentation rounding to two decimals, without artificial compensation.
3. HOME-007 remains pending final approval.
4. Passo 5 is started.

The rounding decision is presentation-only; monetary amounts and accounting formulas remain unchanged.
It was not implemented in this step and the decision registers were not modified.

## Baseline and protection

- Local and remote HEAD matched the expected baseline before testing.
- `apps/web/src-tauri/Cargo.toml` remained untouched and unstaged.
- No CSS, token, font, asset, application, test, dependency or configuration file was changed.
- No real financial data was loaded.

## Test results

| Check | Result |
| --- | --- |
| `preferences.test.ts`, `tokens.test.ts`, `FinancialAmount.test.tsx` | PASS — 3 files, 8 tests |
| Dark-theme search E2E, Chromium 1024 | FAIL — stale expectation vs current Financial Precision color |
| Dark-theme search E2E, Chromium 390 | SKIPPED by existing project guard |
| Context sync validator | PASS |
| Build/tests outside targeted Design System scope | NOT RUN |

Observed failure:

- Test expects `.top-header` `rgb(16, 24, 39)`.
- Browser computes `rgb(11, 30, 36)`, matching the current CSS semantic dark surface (`#0b1e24`).
- This is a test/contract drift or an unresolved design decision, not an implemented correction.

## DS-TOK-001–015 matrix

| ID | Approved scope | Static evidence | Runtime | Status |
| --- | --- | --- | --- | --- |
| DS-TOK-001 | CSS source of truth | CSS variables present | token tests pass | CONFORME with drift audit pending |
| DS-TOK-002 | CSS-first | `styles.css`/`page.css` owners | token tests pass | CONFORME |
| DS-TOK-003 | domain/UI separation | view models and CSS separated | no cross-boundary defect | CONFORME |
| DS-TOK-004 | semantic naming | semantic color names | no new names | CONFORME |
| DS-TOK-005 | token taxonomy | component/semantic/primitive layers | partial runtime | PARZIALMENTE CONFORME |
| DS-TOK-006 | Light/Dark roles | theme variables and media query | dark test exposes expectation drift | PARZIALMENTE CONFORME |
| DS-TOK-007 | theme precedence | preferences resolver | preference tests pass | CONFORME |
| DS-TOK-008 | `nexoraTokens` compatibility | legacy exports retained | token tests pass | CONFORME |
| DS-TOK-009 | hardcoded governance | no automatic global replacement | static only | NON VERIFICATO |
| DS-TOK-010 | component tokens | semantic component usage | partial | PARZIALMENTE CONFORME |
| DS-TOK-011 | token governance | register remains authoritative | no decision mutation | CONFORME DOCUMENTALE |
| DS-TOK-012 | version/deprecation | aliases retained | runtime lifecycle pending | NON VERIFICATO |
| DS-TOK-013 | anti-drift | indexes/registers present | no full scan | NON VERIFICATO |
| DS-TOK-014 | contrast/accessibility | focus/theme rules present | axe/full AT not run | NON VERIFICATO |
| DS-TOK-015 | financial semantics | chart/financial roles separated | FinancialAmount tests pass | CONFORME with visual reservations |

## Home and shared audit

- Financial Precision CSS variables, Inter/JetBrains Mono imports and tabular amount styling are present.
- Chart ordinal roles are separate from financial/feedback semantics.
- Brand assets remain derived from the supplied raster board, variant C; vector master remains unverified.
- Shared compatibility was not broadly certified; no other screen was redesigned or changed.
- Full Light/Dark/System visual matrix, screenshots, font loading shift, PWA/native identity and Passo 6 responsive certification remain pending.

## Corrections proposed, not implemented

- Decide whether the dark search test expectation should be updated to the approved Financial Precision value, or whether the token is wrong. This requires design-system approval and a test update in a later authorized change.
- Add runtime token/contrast coverage only after the decision; do not alter CSS automatically.
- Defer complete typography/reflow/accessibility verification to Passi 6–7 and PWA/native verification to Passo 8.

HOME-007 and HOME-013 remain pending. CP1–CP8 and R1–R6 remain open where previously documented.

## Outcome

`PASS WITH RESERVATIONS`: static/token tests pass, but the dark-theme runtime expectation exposes a
test/design contract drift. No correction or approval was made. Passo 6 is not started.
