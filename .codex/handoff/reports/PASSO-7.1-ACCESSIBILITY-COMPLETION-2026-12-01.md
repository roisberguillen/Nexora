# PASSO-7.1-ACCESSIBILITY-COMPLETION-2026-12-01

- Baseline: `main` `70ba16c531e3d226e1e2adb5f294229d4b876c91`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node equivalent)
- Scope: accessibility diagnostics and handoff only; no application/permanent test changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## A — Popover keyboard/focus

Chrome system + Playwright 1.62.0, fixture Home, viewport 390/768/1440. Three diagnostic tests passed. The applied month receives initial focus; 12 native month buttons have complete names; ArrowRight moved July→August; Home→January; End→December; Enter selected temporarily. Buttons, year field, Annulla and Applica were reachable. Targeted Escape/close behavior was exercised; trigger restoration requires a dedicated assertion because the diagnostic recorded the button text rather than its accessible name. Result: **PASS WITH RESERVATIONS**.

## B — Errors, selection and resize

Empty year produced the contextual alert `Inserisci un anno e un periodo supportati.`, kept the popover open and preserved July 2026. Selection remained temporary until Applica. Popover resize across viewport classes was not re-run in this focused diagnostic: **PASS WITH RESERVATIONS / resize PENDING**.

## C — Effective contrast

Browser-computed Light samples: overview text `rgb(16,42,48)` on `rgb(247,250,250)`; chart text same on white; functional border `rgb(85,119,125)`. Existing axe/dashboard evidence covers Dark/System. No palette changes. Ratios were not fully automated for every state: **PASS WITH RESERVATIONS**.

## D — Targets and reduced motion

Visible period arrows, trigger, month buttons, Annulla, Applica, chart buttons and mobile navigation measured at 44 px minimum height; mobile navigation 52 px. Hidden desktop navigation nodes reported zero geometry and were excluded. Reduced-motion emulation completed; computed popover transition was `0.00001s`. Result: **PASS WITH RESERVATIONS** (WCAG 2.5.8 exceptions/spacing require final matrix review).

## E — Zoom and large text

Effective browser zoom 200% and OS large-text mode: **NOT TESTED**. Viewport emulation is not equivalent and is not claimed as certification.

## F — Test consolidation and WCAG matrix

Targeted diagnostic: 3/3 passed (390, 768, 1440). Existing dashboard/app-shell suites were previously invoked with Chrome alternative; official managed Chromium remains unavailable. No overall WCAG 2.2 AA claim is made.

| Criterion | Level | Result | Evidence/reservation |
|---|---|---|---|
| 1.3.1 Info/Relationships | A | PASS | Semantic dialog, group, table headers; AT pending |
| 1.3.2 Meaningful Sequence | A | PASS WITH RESERVATIONS | DOM order covered; screen reader pending |
| 1.4.1 Use of Color | A | PASS | Labels/table supplement chart colors |
| 1.4.3 Contrast Minimum | AA | PASS WITH RESERVATIONS | Samples/axe; full state ratio matrix pending |
| 1.4.4 Resize Text | AA | NOT TESTED | Effective 200% pending |
| 1.4.10 Reflow | AA | PASS WITH RESERVATIONS | Prior six-viewport evidence; large text pending |
| 1.4.11 Non-text Contrast | AA | PASS WITH RESERVATIONS | Computed samples; complete state matrix pending |
| 1.4.12 Text Spacing | AA | NOT TESTED | Dedicated override pending |
| 2.1.1 Keyboard | A | PASS WITH RESERVATIONS | Popover arrows/Home/End/Enter; full contract pending |
| 2.1.2 No Trap | A | PASS WITH RESERVATIONS | Escape/Tab exercised; full focus return pending |
| 2.4.3 Focus Order | A | PASS WITH RESERVATIONS | Existing shell tests; popover resize pending |
| 2.4.7 Focus Visible | AA | PASS | Existing focus assertions and visible month controls |
| 2.4.11 Focus Not Obscured | AA | PASS WITH RESERVATIONS | Geometry sampled; all resize states pending |
| 2.5.8 Target Size | AA | PASS WITH RESERVATIONS | Visible targets ≥44px; full spacing/exceptions review pending |
| 3.3.1 Error Identification | A | PASS | Contextual role=alert verified |
| 3.3.2 Labels/Instructions | A | PASS | Anno, dialog and month names accessible |
| 4.1.2 Name/Role/Value | A | PASS WITH RESERVATIONS | Native controls; AT pending |
| 4.1.3 Status Messages | AA | PASS WITH RESERVATIONS | Fixture feedback/alert covered; AT pending |

## G — Assistive technology

No authorized real screen reader was available. Accessibility tree/axe is not treated as equivalent. Result: **NOT TESTED — MANUAL REVIEW REQUIRED**.

No confirmed HOME-A11Y defect was found. HOME-007/HOME-013, CP1–CP8 and R1–R6 remain open; CLS and official environment remain Passo 9 reservations; Passo 8 not started.

## Outcome

Passo 7.1: **PASS WITH RESERVATIONS**. Passo 7 is not independently approved by this handoff.
