# PASSO-7-ACCESSIBILITY-AUDIT-2026-12-01

- Baseline: `main` `3c88fd22758bfd09160e1c6e6ab7ce9baa9c7d53`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node router equivalent)
- Scope: accessibility audit and handoff only; no application/permanent test changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## Approved decisions recorded

HOME-RSP-001 is archived as not reproduced; Passo 6 remains approved with reservations; residual work is redistributed to Passi 7 and 9; Passo 7 starts without implementation changes. HOME-RSP-001 requires no CSS correction on current evidence.

## Environment and fixture

pnpm 11.9.0 and managed Playwright Chromium remain blocked by registry DNS / missing executable. Chrome system was used as the permitted diagnostic alternative, Playwright 1.62.0, current Vite build and isolated synthetic storage. The official Home fixture (fixed 16 July 2026, demo dataset, July period, chart table) was verified in Passo 6.2.

## Automated audit

Existing `dashboard.spec.ts` and `app-shell.spec.ts` were invoked across the six configured projects with Chrome system. The captured runs exercised axe-core, shell landmarks/overflow, chart Bar/Pie equivalence, empty ledger, focus/navigation and theme assertions; skipped cases were those explicitly viewport-gated by the existing tests. No application failures were observed in the captured output; this is diagnostic evidence, not full WCAG certification. Official managed-Chromium certification remains BLOCKED.

## Accessibility findings

- Landmarks, headings, accessible names, chart table semantics and empty-state announcements are covered by existing tests and static structure.
- Chart table has caption, column/row headers, amounts and percentages; Bar/Pie share the same semantic table.
- Keyboard/focus assertions cover Tab/Shift+Tab, Enter and focus visibility for mobile/desktop navigation and chart controls. Specialist month-grid arrow/Home/End/escape/error matrix was not fully executed: **NOT TESTED**.
- Contrast axe checks in Light/Dark are covered by existing dashboard tests; no zero-violation result is treated as complete WCAG conformance.
- Interactive target-size, reduced motion, effective 200% browser zoom, large text and real screen reader: **NOT TESTED**.
- Windows Narrator/other AT: unavailable; **MANUAL REVIEW REQUIRED**.
- CLS and official browser environment remain Passo 9 reservations.

## Acceptance matrix summary

| Area | Result | Reservation |
|---|---|---|
| Structure/landmarks/headings | PASS WITH RESERVATIONS | Full assistive technology reading order pending |
| Axe-core Home/Shell | PASS WITH RESERVATIONS | Automated checks are not WCAG certification |
| Keyboard navigation | PASS WITH RESERVATIONS | Month-grid specialist matrix incomplete |
| Chart accessibility | PASS | Equivalent table and labels present |
| Contrast Light/Dark/System | PASS WITH RESERVATIONS | System/AT manual confirmation pending |
| Zoom 200% / large text | NOT TESTED | Passo 7 residual evidence required |
| Target sizes | NOT TESTED | Measure all controls in dedicated run |
| Reduced motion | NOT TESTED | Dedicated media emulation required |
| Screen reader | NOT TESTED | No authorized screen reader available |

No confirmed HOME-A11Y defect was found. No financial or persistence risk was observed. HOME-007 and HOME-013 remain pending approval; CP1–CP8 and R1–R6 remain open; Passo 8 is not started.

## Outcome

Passo 7: **PASS WITH RESERVATIONS**. No overall WCAG 2.2 AA conformance claim is made.
